"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
const vid = () => { try { let v = localStorage.getItem("vid"); if (!v) { v = crypto.randomUUID(); localStorage.setItem("vid", v); } return v; } catch { return ""; } };
const send = (b: object) => navigator.sendBeacon("/api/track", new Blob([JSON.stringify({ ...b, vid: vid() })], { type: "application/json" }));
export default function Track() {
  const path = usePathname();
  useEffect(() => { if (!path.startsWith("/admin")) send({ type: "pageview", path, ref: document.referrer }); }, [path]);
  useEffect(() => {
    const h = (e: MouseEvent) => { const b = (e.target as HTMLElement).closest("button,a"); if (b && !location.pathname.startsWith("/admin")) send({ type: "click", path: location.pathname, label: (b.textContent || "").trim().slice(0, 50) }); };
    document.addEventListener("click", h); return () => document.removeEventListener("click", h);
  }, []);
  return null;
}
