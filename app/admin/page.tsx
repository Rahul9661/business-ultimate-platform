"use client";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
export default function Dash() {
  const [d, setD] = useState<any>(null); const [days, setDays] = useState(30); const [err, setErr] = useState("");
  useEffect(() => { fetch(`/api/admin/stats?days=${days}`).then(async (r) => (r.ok ? setD(await r.json()) : setErr((await r.json()).error))); }, [days]);
  if (err) return <p className="text-red-600">{err}</p>; if (!d) return <p>Loading...</p>;
  const cards = [["Page views", d.views], ["Button clicks", d.clicks], ["Leads", d.leads], ["Converted", d.converted], ["Conversion %", d.rate]];
  return (<div className="space-y-8">
    <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Dashboard</h1>
      <select className="inp w-auto" value={days} onChange={(e) => setDays(+e.target.value)}><option value={7}>7 days</option><option value={30}>30 days</option><option value={365}>1 year</option></select></div>
    <div className="grid gap-4 sm:grid-cols-5">{cards.map(([k, v]) => (<div key={k as string} className="rounded-xl border p-4 dark:border-gray-800"><p className="text-sm text-gray-500">{k}</p><p className="text-2xl font-bold">{v}</p></div>))}</div>
    <div className="h-64"><p className="mb-2 font-medium">Daily visitors (page views)</p><ResponsiveContainer><LineChart data={d.daily}><XAxis dataKey="_id" /><YAxis allowDecimals={false} /><Tooltip /><Line dataKey="v" stroke="#4f46e5" /></LineChart></ResponsiveContainer></div>
    <div className="h-64"><p className="mb-2 font-medium">Most visited pages</p><ResponsiveContainer><BarChart data={d.pages}><XAxis dataKey="_id" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="v" fill="#4f46e5" /></BarChart></ResponsiveContainer></div>
  </div>);
}
