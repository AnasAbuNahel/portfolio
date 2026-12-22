"""Builds the "try it" version of every featured project into dist/demo.

python3.13 scripts/demo/build.py [--only aqari,wajba] [--local /folder/with/clones]
"""

import argparse
import compileall
import concurrent.futures as cf
import hashlib
import json
import os
import pathlib
import py_compile
import re
import shutil
import subprocess
import sys
import urllib.request
import zipfile

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
WORK = pathlib.Path(os.environ.get("DEMO_WORK", ROOT / ".demo"))
OUT = WORK / "new"
DONE = WORK / "out"  # replaced only when everything has been built
BASE = "/portfolio/demo/"
ORIGIN = "https://anasabunahel.github.io"
PYODIDE = "0.29.0"
CDN = f"https://cdn.jsdelivr.net/pyodide/v{PYODIDE}/full/"
CORE = ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip"]
PYODIDE_LOCK_SHA256 = "701557726114e9a968d2088153414b2f126b8631aa734ed98eaf1797d4e4d087"
MB = 1024 * 1024

# Only needed on a real server, or replaced by Pyodide's own build.
DROP = {
    "pip", "setuptools", "psycopg", "psycopg_binary", "psycopg_c", "gunicorn", "redis", "django_redis", "daphne", "twisted", "autobahn",
    "cryptography", "cffi", "pycparser", "stripe", "anthropic", "httpx", "httpcore", "requests", "urllib3", "certifi", "channels_redis",
    "msgpack", "numpy", "pandas", "PIL", "pydantic", "pydantic_core", "_distutils_hack", "txaio", "hyperlink", "constantly", "incremental",
    "zope", "OpenSSL", "service_identity", "pyasn1", "pyasn1_modules", "h11", "anyio", "rich", "pygments",
}
STUBS = {"shopcraft": ["stripe"], "docmind": ["anthropic", "httpx"]}


def run(*cmd, cwd=None, env=None):
    p = subprocess.run([str(c) for c in cmd], cwd=cwd, env={**os.environ, **(env or {})}, capture_output=True, text=True)
    if p.returncode:
        raise RuntimeError(f"{' '.join(map(str, cmd))[:200]}\n{p.stdout[-1500:]}\n{p.stderr[-3000:]}")
    return p.stdout


def fetch(url: str) -> bytes:
    with urllib.request.urlopen(url, timeout=120) as r:  # noqa: S310
        return r.read()


def python_runtime(packages: set[str]) -> dict[str, int]:
    """Copy Pyodide and the packages we use, checked against its lock file."""
    dest = OUT / "_py"
    dest.mkdir(parents=True, exist_ok=True)
    raw = fetch(CDN + "pyodide-lock.json")
    if hashlib.sha256(raw).hexdigest() != PYODIDE_LOCK_SHA256:
        raise RuntimeError("pyodide-lock.json is not the reviewed version")
    lock = json.loads(raw)
    for f, digest in json.loads((HERE / "core.json").read_text()).items():
        data = fetch(CDN + f)
        if hashlib.sha256(data).hexdigest() != digest:
            raise RuntimeError(f"{f} does not match its checksum")
        (dest / f).write_bytes(data)
    sizes, todo = {}, list(packages)
    while todo:
        name = todo.pop()
        if name in sizes:
            continue
        p = lock["packages"][name]
        data = fetch(CDN + p["file_name"])
        if hashlib.sha256(data).hexdigest() != p["sha256"]:
            raise RuntimeError(f"{name} does not match its checksum")
        (dest / p["file_name"]).write_bytes(data)
        sizes[name] = len(data)
        todo += [d.lower().replace("_", "-") for d in p["depends"]]
    lock["packages"] = {k: v for k, v in lock["packages"].items() if k in sizes}
    (dest / "pyodide-lock.json").write_text(json.dumps(lock))
    return {**sizes, "": sum((dest / f).stat().st_size for f in CORE)}, lock


def frontend(p: dict, src: pathlib.Path) -> None:
    fe = src / "frontend"
    base = f"{BASE}{p['id']}/"
    (fe / "demo.config.mjs").write_text(f"""
import {{ mergeConfig, loadConfigFromFile }} from "vite";
const base = {json.dumps(base)};
export default async (env) => mergeConfig((await loadConfigFromFile(env, "vite.config.ts")).config, {{
  base,
  plugins: [{{
    name: "demo-paths", enforce: "pre",
    transform: (code, id) => (/\\/src\\/.*\\.tsx?$/.test(id) ? code.replace("<BrowserRouter>", `<BrowserRouter basename="${{base.slice(0, -1)}}">`) : null),
  }}],
}});
""")
    run("npm", "ci", "--no-audit", "--no-fund", "--ignore-scripts", cwd=fe)
    run("npx", "vite", "build", "--config", "demo.config.mjs", "--outDir", OUT / p["id"], "--emptyOutDir", cwd=fe, env={"VITE_API_URL": base + "api"})


def backend(p: dict, src: pathlib.Path) -> bytes:
    venv, stage = src.parent / "venv", src.parent / "stage"
    shutil.rmtree(stage, ignore_errors=True)
    if not (venv / "bin/python").exists():
        run(sys.executable, "-m", "venv", venv)
    run(venv / "bin/pip", "install", "-q", "--disable-pip-version-check", "-r", src / "backend/requirements.txt", "tzdata==2025.2")
    shutil.copytree(src / "backend", stage / "app", ignore=shutil.ignore_patterns("tests", "__pycache__", "*.sqlite3", "instance", "media", "conftest.py", "*.txt", "*.toml", "*.ini", "Dockerfile", "migrations" if p["kind"] == "flask" else ".git"))
    shutil.copy(HERE / "demo_boot.py", stage / "app")
    (stage / "data").mkdir()
    cfg = json.dumps(json.dumps({k: v for k, v in p.items() if k != "stubs"}))
    code = f"import json, pathlib, demo_boot as d; d.setup(json.loads({cfg}), {str(stage / 'data')!r}, {ORIGIN!r}, {BASE + p['id']!r}); d.seed(pathlib.Path({str(src)!r}))"
    run(venv / "bin/python", "-c", code, cwd=stage / "app", env={"PYTHONDONTWRITEBYTECODE": "1"})

    site = next((venv / "lib").glob("python*/site-packages"))
    def skip(folder, names):
        top = pathlib.Path(folder) == site
        return [n for n in names if n in ("__pycache__", "tests", "testing", "static", "gis") and not top or n.endswith((".so", ".pyi", ".dist-info", ".libs", ".pyx", ".c", ".h")) or (n == "LC_MESSAGES" and pathlib.Path(folder).name != "en") or top and n.removesuffix(".py") in DROP]
    shutil.copytree(site, stage / "site", ignore=skip)
    for info in site.glob("*.dist-info"):  # some libraries read their own version at import
        name = info.name.split("-")[0].lower()
        if name not in {d.lower() for d in DROP}:
            (stage / "site" / info.name).mkdir()
            shutil.copy(info / "METADATA", stage / "site" / info.name)
            if (info / "entry_points.txt").exists():
                shutil.copy(info / "entry_points.txt", stage / "site" / info.name)
    for part in ("app", "site"):
        compileall.compile_dir(stage / part, quiet=2, legacy=True, optimize=1, invalidation_mode=py_compile.PycInvalidationMode.UNCHECKED_HASH, stripdir=str(stage))
        for f in (stage / part).rglob("*.py"):
            if f.with_suffix(".pyc").exists():
                f.unlink()
    target = OUT / p["id"] / "backend.zip"
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp = src.parent / "backend.zip"
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted(stage.rglob("*")):
            if f.is_file():
                z.write(f, f.relative_to(stage))
    return tmp


def build(p: dict, local: pathlib.Path | None) -> str:
    src = WORK / p["id"] / "src"
    shutil.rmtree(src, ignore_errors=True)
    src.parent.mkdir(parents=True, exist_ok=True)
    origin = local / p["dir"] if local else f"https://github.com/AnasAbuNahel/{p['dir']}"
    run("git", "clone", "-q", "--no-checkout", origin, src)
    run("git", "-c", "advice.detachedHead=false", "checkout", "-q", p["commit"], cwd=src)
    p = {**p, "stubs": STUBS.get(p["id"], [])}
    with cf.ThreadPoolExecutor(2) as pool:
        zip_file, _ = pool.submit(backend, p, src), pool.submit(frontend, p, src).result()
        archive = zip_file.result()
    dest = OUT / p["id"]
    shutil.move(archive, dest / "backend.zip")
    (dest / "demo.json").write_text(json.dumps({k: p[k] for k in ("id", "kind", "packages", "accounts", "login", "stubs")}, ensure_ascii=False))
    shutil.rmtree(src / "frontend/node_modules", ignore_errors=True)
    return p["id"]


def page(p: dict, name: str, sizes: dict, lock: dict) -> None:
    dest = OUT / p["id"]
    need, todo = 0, ["sqlite3", *p["packages"]]
    seen = set()
    while todo:
        n = todo.pop()
        if n not in seen:
            seen.add(n)
            need += sizes[n]
            todo += [d.lower().replace("_", "-") for d in lock["packages"][n]["depends"]]
    archive = (dest / "backend.zip").read_bytes()
    core = sizes[""] * 0.42  # the browser receives the runtime compressed
    html = (dest / "index.html").read_text()
    m = re.search(r'<script type="module"[^>]*src="([^"]+)"[^>]*></script>', html)
    data = {
        "id": p["id"], "name": name, "accounts": p["accounts"], "app": m[1],
        "v": hashlib.sha256(archive).hexdigest()[:12], "size": round((core + need + len(archive)) / MB) + 1,
    }
    attr = json.dumps(data, ensure_ascii=False).replace("&", "&amp;").replace('"', "&quot;")
    boot = hashlib.sha256((HERE / "run/boot.js").read_bytes()).hexdigest()[:8]
    html = html.replace(m[0], "").replace("</body>", f'<script type="module" data-demo="{attr}" data-base="{BASE}{p["id"]}/" src="{BASE}_run/boot.js?{boot}"></script></body>')
    (dest / "index.html").write_text(html.replace("</head>", '<meta name="robots" content="noindex" /></head>'))


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--only", default="")
    a.add_argument("--local", type=pathlib.Path)
    args = a.parse_args()
    projects = json.loads((HERE / "projects.json").read_text())
    chosen = [p for p in projects if not args.only or p["id"] in args.only.split(",")]
    if not args.only:
        shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True, exist_ok=True)
    names = dict(re.findall(r'id: "(\w+)",\s*name: "([^"]+)"', (ROOT / "src/content.ts").read_text()))
    with cf.ThreadPoolExecutor(5) as pool:
        runtime = pool.submit(python_runtime, {"sqlite3", *(x for p in projects for x in p["packages"])})
        jobs = [pool.submit(build, p, args.local) for p in chosen]
        for j in cf.as_completed(jobs):
            print("built", j.result(), flush=True)
        sizes, lock = runtime.result()
    for p in chosen:
        page(p, names.get(p["id"], p["id"]), sizes, lock)
    shutil.copytree(HERE / "run", OUT / "_run", dirs_exist_ok=True)
    shutil.move(OUT / "_run/sw.js", OUT / "sw.js")
    shutil.rmtree(DONE, ignore_errors=True)
    shutil.copytree(OUT, DONE)
    for d in sorted(OUT.iterdir()):
        if d.is_dir():
            print(f"{sum(f.stat().st_size for f in d.rglob('*') if f.is_file()) / MB:6.1f} MB  {d.name}")


main()
