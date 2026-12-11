"use client";
import { useEffect, useState } from "react";
const host = (u: string) => { if (!u) return "direct"; try { return new URL(u).hostname; } catch { return u; } };
export default function R() {
  const [d, setD] = useState<any>(null); const [days, setDays] = useState(30); const [err, setErr] = useState("");
  useEffect(() => { fetch(`/api/admin/breakdown?days=${days}`).then(async (r) => (r.ok ? setD(await r.json()) : setErr((await r.json()).error))); }, [days]);
  if (err) return <p className="text-red-600">{err}</p>; if (!d) return <p>Loading...</p>;
  const T = (t: string, rows: any[], k = "v", map = (x: string) => x || "-") => (<div className="rounded-xl border p-4 dark:border-gray-800"><b>{t}</b>{rows.map((x) => <p key={x._id} className="text-sm">{map(x._id)}: {x[k]}</p>)}{!rows.length && <p className="text-sm text-gray-500">No data yet</p>}</div>);
  const csv = () => { const rows = [["section", "name", "value"], ...Object.entries(d).filter(([, a]) => Array.isArray(a)).flatMap(([s, a]: any) => a.map((x: any) => [s, x._id, x.v ?? x.total]))]; const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([rows.join("\n").replace(/,/g, ",")])); el.download = "report.csv"; el.click(); };
  return (<div className="space-y-4"><div className="flex justify-between"><h1 className="text-2xl font-bold">Reports</h1><span className="flex gap-2"><select className="inp w-auto" value={days} onChange={(e) => setDays(+e.target.value)}><option value={7}>7 days</option><option value={30}>30 days</option><option value={365}>1 year</option></select><button className="btn" onClick={csv}>Export CSV</button></span></div>
    <p>Unique visitors (anonymous browser IDs): <b>{d.uniques}</b></p><div className="grid gap-4 sm:grid-cols-3">{T("Most viewed products/services", d.products)}{T("Countries (only when host provides it)", d.countries.filter((x: any) => x._id))}{T("Devices", d.devices)}{T("Browsers", d.browsers)}{T("Traffic sources", d.sources, "v", host)}{T("Lead status", d.status)}{T("Top clicked buttons", d.clicks)}
      <div className="rounded-xl border p-4 dark:border-gray-800"><b>Staff performance</b>{d.staff.map((x: any) => <p key={x._id} className="text-sm">{x._id || "Unassigned"}: {x.total} leads, {x.converted} converted</p>)}</div></div>
    <p className="text-xs text-gray-500">Country data comes only from the hosting provider's coarse country header (e.g. Vercel); no IP address is stored.</p></div>);
}
