"use client";
import { useEffect, useState } from "react";
import Upload from "@/components/Upload";
export default function Prods() {
  const [p, setP] = useState<any[]>([]); const [err, setErr] = useState("");
  const load = () => fetch("/api/products?all=1").then(async (r) => (r.ok ? setP(await r.json()) : setErr((await r.json()).error)));
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = e.currentTarget; await fetch("/api/products", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(f))) }); f.reset(); load(); }
  const upd = (id: string, b: object) => fetch("/api/products", { method: "PATCH", body: JSON.stringify({ id, ...b }) }).then(load);
  const del = (id: string) => confirm("Delete?") && fetch("/api/products", { method: "DELETE", body: JSON.stringify({ id }) }).then(load);
  if (err) return <p className="text-red-600">{err}</p>;
  return (<div><h1 className="mb-4 text-2xl font-bold">Products / Services</h1>
    <form onSubmit={add} className="mb-6 grid gap-2 sm:grid-cols-4"><input name="title" required placeholder="Title" className="inp" /><input name="category" placeholder="Category" className="inp" /><input name="price" placeholder="Price / Quote" className="inp" /><input name="image" placeholder="Image URL" className="inp" /><input name="subcategory" placeholder="Subcategory" className="inp" /><input name="gallery" placeholder="Gallery URLs (comma-separated)" className="inp" /><input name="seoTitle" placeholder="SEO title" className="inp" /><input name="seoDescription" placeholder="SEO description" className="inp" /><Upload onDone={(u) => ((document.querySelector("input[name=image]") as HTMLInputElement).value = u)} />
      <textarea name="description" placeholder="Description" className="inp sm:col-span-3" /><select name="status" className="inp"><option value="draft">draft</option><option value="published">published</option><option value="archived">archived</option></select><button className="btn">Add</button></form>
    <div className="space-y-2">{p.map((x) => (<div key={x._id} className="flex items-center justify-between rounded-xl border p-3 dark:border-gray-800"><span>{x.title} <i className="text-xs text-gray-500">{x.category}</i></span>
      <span className="flex gap-2"><select className="inp w-auto" value={x.status} onChange={(e) => upd(x._id, { status: e.target.value })}><option>draft</option><option>published</option><option>archived</option></select><button onClick={() => del(x._id)} className="text-red-600">Delete</button></span></div>))}</div></div>);
}
