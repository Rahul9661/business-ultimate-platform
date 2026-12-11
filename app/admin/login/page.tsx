"use client";
import { useState } from "react";
export default function Login() {
  const [err, setErr] = useState("");
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = await fetch("/api/auth/login", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
    if (r.ok) location.href = "/admin"; else setErr((await r.json()).error);
  }
  return (<form onSubmit={go} className="mx-auto mt-24 max-w-sm space-y-4 p-6"><h1 className="text-2xl font-bold">Admin Login</h1>
    <input name="email" type="email" placeholder="Email" className="inp" required /><input name="password" type="password" placeholder="Password" className="inp" required />
    <button className="btn w-full">Login</button>{err && <p className="text-red-600">{err}</p>}</form>);
}
