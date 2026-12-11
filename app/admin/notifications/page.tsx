"use client";
import { useEffect, useState } from "react";
export default function N() {
  const [d, setD] = useState<any>(null); const [err, setErr] = useState("");
  const load = () => fetch("/api/admin/notifications").then(async (r) => (r.ok ? setD(await r.json()) : setErr((await r.json()).error)));
  useEffect(() => { load(); }, []);
  if (err) return <p className="text-red-600">{err}</p>; if (!d) return <p>Loading...</p>;
  return (<div className="space-y-6"><h1 className="text-2xl font-bold">Notifications & Reminders</h1>
    <section><h2 className="font-semibold">Follow-ups due (today/overdue/tomorrow): {d.due.length}</h2>{d.due.map((x: any) => <p key={x._id} className="text-sm">⏰ {x.name} — {new Date(x.followUpAt).toLocaleDateString()} ({x.status})</p>)}</section>
    <section><div className="flex justify-between"><h2 className="font-semibold">History</h2><button className="btn" onClick={() => fetch("/api/admin/notifications", { method: "PATCH" }).then(load)}>Mark all read</button></div>
      <p className="text-xs text-gray-500">Email status "not configured" means RESEND_* env vars are not set, so no email was sent.</p>
      {d.notifications.map((n: any) => <p key={n._id} className={`text-sm ${n.read ? "text-gray-500" : "font-medium"}`}>{new Date(n.createdAt).toLocaleString()} · {n.message} · email: {n.emailStatus} · whatsapp: {n.whatsappStatus || "n/a"}</p>)}</section></div>);
}
