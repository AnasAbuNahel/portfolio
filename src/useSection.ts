import { useEffect, useState } from "react";

/** The section currently on screen, for marking it in the navigation. */
export function useSection(keys: string[]): string {
  const [now, setNow] = useState(keys[0]);
  const joined = keys.join();
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: "-35% 0px -60%" });
    joined.split(",").forEach((k) => { const el = document.getElementById(k); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [joined]);
  return now;
}
