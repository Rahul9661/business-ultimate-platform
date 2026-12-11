"use client";
import { useEffect, useState } from "react";
export default function Manage({ endpoint, title, statuses, quote }: { endpoint: string; title: string; statuses: string[]; quote?: boolean }) {
  const [l, setL] = useState<any[]>([]); const [err, setErr] = useState("");
  const load = () => fetch(endpoint).then(async (r) => (r.ok ? setL(await r.json()) : setErr((await r.json()).error)));
  useEffect(() => { load(); }, []);
  const patch = (b: object) => fetch(endpoint, { method: "PATCH", body: JSON.stringify(b) }).then(load);
  const dl = (x: any) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([`<h1>Quotation #${x._id}</h1><p>To: ${x.name} (${x.email})</p><p>${x.details}</p><h2>Amount: ${x.amount ?? "TBD"}</h2><p>Status: ${x.status}</p>`], { type: "text/html" })); a.download = `quotation-${x._id}.html`; a.click(); };
  if (err) return <p className="text-red-600">{err}</p>;
  return (<div><h1 className="mb-4 text-2xl font-bold">{title} ({l.length})</h1><div className="space-y-3">{l.map((x) => (
    <div key={x._id} className="rounded-xl border p-4 dark:border-gray-800"><div className="flex justify-between"><b>{x.name}</b>
      <select className="inp w-auto" value={x.status} onChange={(e) => patch({ id: x._id, status: e.target.value })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></div>
      <p className="text-sm text-gray-500">{x.email} · {x.phone} {x.date && `· ${x.date} ${x.time}`}</p><p className="my-2 text-sm">{x.details}</p>
      <div className="flex gap-3 text-sm"><input className="inp w-32" placeholder="Staff" defaultValue={x.assignedTo} onBlur={(e) => patch({ id: x._id, assignedTo: e.target.value })} />
        {quote && <><input className="inp w-32" type="number" placeholder="Amount" defaultValue={x.amount} onBlur={(e) => patch({ id: x._id, amount: +e.target.value })} /><button className="btn" onClick={() => dl(x)}>Download</button></>}</div></div>))}</div></div>);
}
