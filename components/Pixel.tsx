"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
export default function Pixel({ id }: { id?: string }) {
  const [ok, setOk] = useState<string | null>("x"); const path = usePathname();
  useEffect(() => setOk(localStorage.getItem("consent")), []);
  useEffect(() => {
    if (!id || ok !== "yes" || path.startsWith("/admin")) return; const w = window as any;
    if (!w.fbq) { const n: any = (w.fbq = (...a: any[]) => (n.callMethod ? n.callMethod(...a) : n.q.push(a))); n.q = []; n.loaded = true; n.version = "2.0";
      const s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(s); w.fbq("init", id); }
    w.fbq("track", "PageView"); // once per route change; no personal data is ever sent
  }, [id, ok, path]);
  if (ok !== null || !id) return null;
  const set = (v: string) => { localStorage.setItem("consent", v); setOk(v); };
  return (<div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-4 border-t bg-white p-4 text-sm dark:bg-gray-900"><span>We use cookies for marketing analytics. No personal data is shared with ad platforms.</span>
    <span className="flex gap-2"><button className="btn" onClick={() => set("yes")}>Accept</button><button className="rounded-lg border px-4 py-2" onClick={() => set("no")}>Decline</button></span></div>);
}
