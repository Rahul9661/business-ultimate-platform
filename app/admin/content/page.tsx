"use client";
import { useEffect, useState } from "react";
import Upload from "@/components/Upload";
const TYPES = ["pricing", "logo", "industry", "blog", "portfolio", "case", "team", "testimonial", "faq", "job", "resource", "page"];
export default function C() {
  const [l, setL] = useState<any[]>([]); const [img, setImg] = useState(""); const [err, setErr] = useState("");
  const load = () => fetch("/api/content?all=1").then(async (r) => (r.ok ? setL(await r.json()) : setErr((await r.json()).error)));
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = e.currentTarget; await fetch("/api/content", { method: "POST", body: JSON.stringify({ ...Object.fromEntries(new FormData(f)), image: img }) }); f.reset(); setImg(""); load(); }
  const upd = (id: string, b: object) => fetch("/api/content", { method: "PATCH", body: JSON.stringify({ id, ...b }) }).then(load);
  const del = (id: string) => confirm("Delete?") && fetch("/api/content", { method: "DELETE", body: JSON.stringify({ id }) }).then(load);
  if (err) return <p className="text-red-600">{err}</p>;
  return (<div><h1 className="mb-4 text-2xl font-bold">Content (public page: /c/&lt;type&gt;)</h1>
    <form onSubmit={add} className="mb-6 grid gap-2 sm:grid-cols-3"><select name="type" className="inp">{TYPES.map((t) => <option key={t}>{t}</option>)}</select><input name="title" required placeholder="Title" className="inp" />
      <select name="status" className="inp"><option>draft</option><option>published</option><option>archived</option></select><textarea name="body" placeholder="Body" className="inp sm:col-span-3" rows={3} /><input name="seoTitle" placeholder="SEO title" className="inp" /><input name="seoDescription" placeholder="SEO description" className="inp sm:col-span-2" />
      <div className="sm:col-span-2"><Upload onDone={setImg} />{img && <span className="text-xs text-green-600"> ✓ uploaded</span>}</div><button className="btn">Add</button></form>
    <div className="space-y-2">{l.map((x) => (<div key={x._id} className="flex items-center justify-between rounded-xl border p-3 dark:border-gray-800"><span><i className="text-xs text-gray-500">{x.type}</i> {x.title}</span>
      <span className="flex gap-2"><select className="inp w-auto" value={x.status} onChange={(e) => upd(x._id, { status: e.target.value })}><option>draft</option><option>published</option><option>archived</option></select><button onClick={() => del(x._id)} className="text-red-600">Delete</button></span></div>))}</div></div>);
}
