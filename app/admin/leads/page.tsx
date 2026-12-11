"use client";
import { useEffect, useState } from "react";
const ST = ["new", "contacted", "quoted", "converted", "lost"];
export default function Leads() {
  const [l, setL] = useState<any[]>([]); const [err, setErr] = useState("");
  const load = () => fetch("/api/leads").then(async (r) => (r.ok ? setL(await r.json()) : setErr((await r.json()).error)));
  useEffect(() => { load(); }, []);
  const patch = (b: object) => fetch("/api/leads", { method: "PATCH", body: JSON.stringify(b) }).then(load);
  const csv = () => { const rows = [["name", "email", "phone", "status", "date"], ...l.map((x) => [x.name, x.email, x.phone || "", x.status, x.createdAt])]; const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")])); a.download = "leads.csv"; a.click(); };
  if (err) return <p className="text-red-600">{err}</p>;
  return (<div><div className="mb-4 flex justify-between"><h1 className="text-2xl font-bold">Leads ({l.length})</h1><button onClick={csv} className="btn">Export CSV</button></div>
    <div className="space-y-3">{l.map((x) => (<div key={x._id} className="rounded-xl border p-4 dark:border-gray-800">
      <div className="flex justify-between"><b>{x.name}</b><select className="inp w-auto" value={x.status} onChange={(e) => patch({ id: x._id, status: e.target.value })}>{ST.map((s) => <option key={s}>{s}</option>)}</select></div>
      <p className="text-sm text-gray-500">{x.email} · {x.phone}</p><p className="my-2 text-sm">{x.message}</p>
      {x.notes?.map((n: any, i: number) => <p key={i} className="text-xs text-gray-500">📝 {n.text}</p>)}
      <label className="mt-2 block text-xs">Follow-up date <input type="date" className="inp w-auto" defaultValue={x.followUpAt?.slice(0, 10)} onChange={(e) => patch({ id: x._id, followUpAt: e.target.value })} /></label><input className="inp mt-2 text-sm" placeholder="Add note + Enter" onKeyDown={(e) => { if (e.key === "Enter") { patch({ id: x._id, note: e.currentTarget.value }); e.currentTarget.value = ""; } }} />
    </div>))}</div></div>);
}
