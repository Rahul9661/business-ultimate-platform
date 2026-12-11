"use client";
import { useState } from "react";
export default function Form({ endpoint, title, fields, event, upload }: { upload?: boolean; endpoint: string; title: string; fields: [string, string, string][]; event: string }) {
  const [st, setSt] = useState("");
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget; setSt("sending");
    const fd = new FormData(f); const body: any = Object.fromEntries(fd); const file = fd.get("file") as File | null; delete body.file;
    if (upload && file && file.size) { const u = new FormData(); u.append("file", file); const ur = await fetch("/api/applications/upload", { method: "POST", body: u }); if (!ur.ok) { setSt("err"); return; } body.resume = (await ur.json()).url; }
    const r = await fetch(endpoint, { method: "POST", body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { f.reset(); (window as any).fbq?.("track", event); setSt("ok:" + (j.id || "")); } else setSt("err");
  }
  return (<form onSubmit={go} className="card mx-auto my-10 max-w-lg space-y-4 p-8"><h2 className="text-2xl font-bold">{title}</h2>
    {fields.map(([n, t, p]) => t === "textarea" ? <textarea key={n} name={n} required placeholder={p} rows={4} className="inp" /> : <input key={n} name={n} type={t} required={n !== "phone"} placeholder={p} className="inp" />)}
    {upload && <label className="block text-sm">Resume (PDF/DOC, max 3MB)<input name="file" type="file" accept=".pdf,.doc,.docx" className="mt-1 block" /></label>}<button className="btn" disabled={st === "sending"}>Submit</button>
    {st.startsWith("ok") && <p className="text-green-600">Received!{st.length > 3 && <> Tracking ID: <b>{st.slice(3)}</b> (use it on the Track page)</>}</p>}{st === "err" && <p className="text-red-600">Please check your inputs.</p>}</form>);
}
