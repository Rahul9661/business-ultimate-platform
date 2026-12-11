"use client";
import { useEffect, useState } from "react";
const ROLES = ["superadmin", "admin", "manager", "sales", "content", "support"];
export default function S() {
  const [d, setD] = useState<any>(null); const [err, setErr] = useState("");
  const load = () => fetch("/api/admin/staff").then(async (r) => (r.ok ? setD(await r.json()) : setErr((await r.json()).error)));
  useEffect(() => { load(); }, []);
  const call = async (method: string, b: object) => { const r = await fetch("/api/admin/staff", { method, body: JSON.stringify(b) }); if (!r.ok) alert((await r.json()).error); load(); };
  if (err) return <p className="text-red-600">{err}</p>; if (!d) return <p>Loading...</p>;
  return (<div className="space-y-6"><h1 className="text-2xl font-bold">Staff & Roles</h1>
    <form onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; call("POST", Object.fromEntries(new FormData(f))); f.reset(); }} className="grid gap-2 sm:grid-cols-5"><input name="name" required placeholder="Name" className="inp" /><input name="email" type="email" required placeholder="Email" className="inp" /><input name="password" type="password" minLength={8} required placeholder="Password (8+)" className="inp" />
      <select name="role" className="inp">{ROLES.map((r) => <option key={r}>{r}</option>)}</select><button className="btn">Add staff</button></form>
    <div className="space-y-2">{d.users.map((u: any) => (<div key={u._id} className="flex items-center justify-between rounded-xl border p-3 dark:border-gray-800"><span>{u.name} <i className="text-xs text-gray-500">{u.email}</i></span>
      <span className="flex gap-2"><select className="inp w-auto" value={u.role} onChange={(e) => call("PATCH", { id: u._id, role: e.target.value })}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
        <button className="text-sm underline" onClick={() => call("PATCH", { id: u._id, active: !u.active })}>{u.active ? "Deactivate" : "Activate"}</button>
        <button className="text-sm underline" onClick={() => { const p = prompt("New password (8+ chars)"); if (p) call("PATCH", { id: u._id, password: p }); }}>Reset password</button></span></div>))}</div>
    <h2 className="font-semibold">Audit log (last 50)</h2><ul className="text-xs text-gray-500">{d.audit.map((a: any) => <li key={a._id}>{new Date(a.at).toLocaleString()} · {a.user} · {a.action} {a.target}</li>)}</ul></div>);
}
