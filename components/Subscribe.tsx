"use client";
import { useState } from "react";
export default function Subscribe() {
  const [m, setM] = useState("");
  async function go(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = e.currentTarget; const r = await fetch("/api/newsletter", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(f))) }); setM(r.ok ? "Subscribed!" : "Invalid email"); if (r.ok) f.reset(); }
  return (<form onSubmit={go} className="mt-3 flex flex-wrap items-center gap-2"><input name="email" type="email" required placeholder="Newsletter email" className="inp max-w-xs" /><button className="btn">Subscribe</button><span>{m}</span></form>);
}
