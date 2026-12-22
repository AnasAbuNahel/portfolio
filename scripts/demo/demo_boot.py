"""Runs a project's real backend for one visitor. Used twice: at build time to create the
sample database, and in the visitor's browser (Pyodide) to answer the frontend's requests."""

import io
import os
import pathlib
import sys
import types
import urllib.parse

CFG: dict = {}
DATA = pathlib.Path()
APP = None
EVENTS: list = []
PRISTINE: dict = {}
ORIGIN = ""

DJANGO_SETTINGS = """
from config.settings import *

INSTALLED_APPS = [a for a in INSTALLED_APPS if a != "daphne"]
MIDDLEWARE = [m for m in MIDDLEWARE if "whitenoise" not in m and "GZip" not in m]
STORAGES["staticfiles"] = {"BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage"}
PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]  # throwaway local data
DATABASES["default"].update(CONN_MAX_AGE=0, CONN_HEALTH_CHECKS=False)
for _k in REST_FRAMEWORK["DEFAULT_THROTTLE_RATES"]:
    REST_FRAMEWORK["DEFAULT_THROTTLE_RATES"][_k] = None  # one visitor, nothing to protect
ALLOWED_HOSTS = ["*"]
"""


class _Stub(types.ModuleType):
    """Stands in for services a browser can't reach (payment and AI providers)."""

    __path__: list = []

    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        value = type(name, (Exception,), {"__init__": lambda self, *a, **k: None})
        setattr(self, name, value)
        return value


def _patch_passwords():
    import hashlib

    import werkzeug.security as ws

    def make(password, *_a, **_k):
        return "demo$" + hashlib.sha256(password.encode()).hexdigest()

    ws.generate_password_hash = make
    ws.check_password_hash = lambda stored, password: stored == make(password)


def setup(cfg: dict, data: str, origin: str, base: str) -> None:
    """Prepare the environment, then import the project exactly as its server would."""
    global APP, DATA, ORIGIN
    CFG.update(cfg)
    DATA, ORIGIN = pathlib.Path(data), origin
    key = "browser-demo-only-this-is-not-a-secret-0123456789"
    os.environ.update(
        DATABASE_URL=f"sqlite:///{DATA}/db.sqlite3", MEDIA_ROOT=f"{DATA}/media",
        DJANGO_SECRET_KEY=key, SECRET_KEY=key, JWT_SECRET_KEY=key, FLASK_ENV="production",
        SECURE_SSL_REDIRECT="False", CSRF_TRUSTED_ORIGINS=origin, PUBLIC_URL=origin + base,
        DJANGO_ALLOW_ASYNC_UNSAFE="1", DEMO_MODE="1", SSE_MAX_SECONDS="0", LOG_LEVEL="ERROR",
    )
    browser = ["ssl"] if sys.platform == "emscripten" else []
    for name in cfg.get("stubs", []) + browser:
        sys.modules[name] = _Stub(name)
    if cfg["kind"] == "django":
        settings = types.ModuleType("demo_settings")
        sys.modules["demo_settings"] = settings
        exec(DJANGO_SETTINGS, settings.__dict__)  # noqa: S102
        os.environ["DJANGO_SETTINGS_MODULE"] = "demo_settings"
        from django.core.wsgi import get_wsgi_application

        APP = get_wsgi_application()
        if cfg["id"] == "teamflow":
            _patch_channels()
    else:
        _patch_passwords()
        from app.config import Config

        Config.RATELIMIT_ENABLED = False
        from app import create_app

        APP = create_app()


def _patch_channels():
    """Board events go straight to the open tabs instead of through Redis."""
    from apps.workspaces import broadcast

    class Layer:
        def group_send(self, group, message):
            EVENTS.append([group, message])

    broadcast.get_channel_layer = Layer
    broadcast.async_to_sync = lambda f: f


def handle(method: str, url: str, headers: dict, body: bytes) -> tuple:
    """One HTTP request through WSGI. Returns (status, headers, body)."""
    path, _, query = url.partition("?")
    path = urllib.parse.unquote(path)
    if path.startswith("/media/"):
        return _media(path)
    host = ORIGIN.split("//")[1]
    env = {
        "REQUEST_METHOD": method, "SCRIPT_NAME": "", "PATH_INFO": path.encode().decode("latin-1"), "QUERY_STRING": query,
        "SERVER_NAME": host.split(":")[0], "SERVER_PORT": "443", "SERVER_PROTOCOL": "HTTP/1.1", "REMOTE_ADDR": "127.0.0.1",
        "HTTP_HOST": host, "HTTP_X_FORWARDED_PROTO": ORIGIN.split(":")[0], "HTTP_ORIGIN": ORIGIN, "HTTP_REFERER": ORIGIN + "/",
        "wsgi.version": (1, 0), "wsgi.url_scheme": ORIGIN.split(":")[0], "wsgi.input": io.BytesIO(body), "wsgi.errors": sys.stderr,
        "wsgi.multithread": False, "wsgi.multiprocess": False, "wsgi.run_once": False, "CONTENT_LENGTH": str(len(body)),
    }
    for k, v in headers.items():
        k = k.upper().replace("-", "_")
        if k in ("HOST", "ORIGIN", "REFERER", "CONTENT_LENGTH", "ACCEPT_ENCODING"):
            continue
        env[k if k == "CONTENT_TYPE" else "HTTP_" + k] = v
    out: list = []
    chunks = APP(env, lambda status, hdrs, _exc=None: out.append((int(status[:3]), [list(h) for h in hdrs])))
    try:
        data = b"".join(chunks)
    finally:
        getattr(chunks, "close", lambda: None)()
    return out[0][0], out[0][1], data


def _media(path: str) -> tuple:
    import mimetypes

    root = (DATA / "media").resolve()
    file = (root / path.removeprefix("/media/")).resolve()
    if root not in file.parents or not file.is_file():
        return 404, [], b""
    return 200, [["Content-Type", mimetypes.guess_type(file.name)[0] or "application/octet-stream"]], file.read_bytes()


def files() -> dict:
    return {str(f.relative_to(DATA)): f.read_bytes() for f in DATA.rglob("*") if f.is_file()}


def remember() -> None:
    PRISTINE.update(files())


def changed() -> dict:
    """What the visitor changed since the sample data was loaded."""
    return {k: v for k, v in files().items() if PRISTINE.get(k) != v}


def restore(extra: dict | None = None) -> None:
    """Back to the sample data, plus any saved changes."""
    wanted = {**PRISTINE, **(extra or {})}
    if CFG["kind"] == "flask":
        from app.extensions import db

        with APP.app_context():
            db.engine.dispose()
    for name in files().keys() - wanted.keys():
        (DATA / name).unlink()
    for name, data in wanted.items():
        (DATA / name).parent.mkdir(parents=True, exist_ok=True)
        (DATA / name).write_bytes(data)
    if CFG["kind"] == "django":
        from django.core.cache import cache

        cache.clear()


def seed(source: pathlib.Path) -> None:
    """Build time only: create the tables and the sample data."""
    if CFG["kind"] == "django":
        from django.core.management import call_command

        call_command("migrate", verbosity=0)
        call_command("seed_demo")
        return
    from app.extensions import db

    with APP.app_context():
        db.create_all()
        if CFG["id"] != "docmind":
            from app.seed import seed as run

            run()
    if CFG["id"] == "docmind":
        _seed_docmind(source / "samples")


def _seed_docmind(samples: pathlib.Path) -> None:
    client = APP.test_client()
    who = CFG["accounts"][0]
    base = {"base_url": "https://localhost"}
    r = client.post("/api/auth/register", json={"email": who["email"], "password": who["password"], "name": "Demo"}, **base)
    assert r.status_code == 201, r.data
    csrf = client.get_cookie("csrf_access_token", "localhost").value
    for f in sorted(samples.iterdir()):
        r = client.post("/api/documents", data={"file": (io.BytesIO(f.read_bytes()), f.name)}, headers={"X-CSRF-TOKEN": csrf}, **base)
        assert r.status_code in (200, 201), r.data
