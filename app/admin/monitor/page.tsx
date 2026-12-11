"use client";
import { useEffect, useState } from "react";
export default function M() {
  const [d, setD] = useState<any>(null); const [err, setErr] = useState("");
  useEffect(() => { fetch("/api/admin/monitor").then(async (r) => (r.ok ? setD(await r.json()) : setErr((await r.json()).error))); }, []);
  if (err) return <p className="text-red-600">{err}</p>; if (!d) return <p>Loading...</p>;
  const m = d.mongo, c = d.cloudinary;
  return (<div className="space-y-6"><h1 className="text-2xl font-bold">System Monitor</h1>
    {d.alerts.map((a: string) => <p key={a} className="rounded bg-red-100 p-3 text-red-700">⚠ {a}</p>)}
    <section className="rounded-xl border p-4 dark:border-gray-800"><h2 className="font-semibold">MongoDB Atlas — {m.status}</h2>
      {m.status === "connected" ? <><p>Used: {m.usedMB} MB (data {m.dataMB} MB) · Limit: {m.limitMB} MB · Remaining (estimate): {m.remainingMB} MB</p><p className="text-xs text-gray-500">{m.limitNote}</p>
        <ul className="mt-2 text-sm">{m.collections.map((x: any) => <li key={x.name}>{x.name}: {x.count} records</li>)}</ul></> : <p className="text-red-600">{m.error}</p>}</section>
    <section className="rounded-xl border p-4 dark:border-gray-800"><h2 className="font-semibold">Cloudinary — {c.status}</h2>
      {c.status === "connected" ? <pre className="overflow-auto text-xs">{JSON.stringify({ plan: c.plan, storage: c.storage, bandwidth: c.bandwidth, transformations: c.transformations, resources: c.resources }, null, 2)}</pre> : <p className="text-sm text-gray-500">{c.error || "Add Cloudinary env vars to see real usage."}</p>}</section>
    <p className="text-xs text-gray-500">Alert threshold: {d.warnPct}% (STORAGE_WARN_PCT). Values shown are provider-reported; nothing is invented.</p></div>);
}
