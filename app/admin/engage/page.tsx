"use client";
import { useEffect, useState } from "react";
export default function E() {
  const [s, setS] = useState<any[]>([]); const [r, setR] = useState<any[]>([]); const [err, setErr] = useState("");
  const load = () => { fetch("/api/newsletter").then(async (x) => (x.ok ? setS(await x.json()) : setErr((await x.json()).error))); fetch("/api/reviews?all=1").then(async (x) => x.ok && setR(await x.json())); };
  useEffect(() => { load(); }, []);
  const st = (id: string, status: string) => fetch("/api/reviews", { method: "PATCH", body: JSON.stringify({ id, status }) }).then(load);
  const csv = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["email,date\n" + s.map((x) => `${x.email},${x.createdAt}`).join("\n")])); a.download = "subscribers.csv"; a.click(); };
  if (err) return <p className="text-red-600">{err}</p>;
  return (<div className="space-y-6"><section><div className="flex justify-between"><h1 className="text-2xl font-bold">Newsletter ({s.length})</h1><button className="btn" onClick={csv}>Export CSV</button></div><p className="text-sm text-gray-500">{s.slice(0, 20).map((x) => x.email).join(", ")}</p></section>
    <section><h2 className="mb-2 text-xl font-bold">Reviews</h2>{r.map((x) => <div key={x._id} className="mb-2 flex items-center justify-between rounded-xl border p-3 dark:border-gray-800"><span>{"★".repeat(x.rating)} {x.name}: {x.text} <i className="text-xs">({x.status})</i></span><span className="flex gap-2"><button onClick={() => st(x._id, "approved")}>Approve</button><button className="text-red-600" onClick={() => st(x._id, "rejected")}>Reject</button></span></div>)}</section></div>);
}
