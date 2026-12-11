"use client";
import { useState } from "react";
const ALL = ["products", "testimonial", "logo", "faq"];
export default function SectionOrder({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const cur = (value || ALL.join(",")).split(",").map((x) => x.trim()).filter((x) => ALL.includes(x));
  const [drag, setDrag] = useState<number | null>(null);
  const out = (a: string[]) => onChange(a.join(",") || "none");
  const swap = (i: number, j: number) => { if (j < 0 || j >= cur.length) return; const a = [...cur]; [a[i], a[j]] = [a[j], a[i]]; out(a); };
  const drop = (to: number) => { if (drag === null || drag === to) return; const a = [...cur]; const [x] = a.splice(drag, 1); a.splice(to, 0, x); out(a); setDrag(null); };
  return (<div className="text-sm"><p className="mb-1">Homepage sections (drag, or use arrows on mobile)</p>
    {cur.map((k, i) => (<div key={k} draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => drop(i)} className="my-1 flex cursor-move items-center justify-between rounded border p-2 dark:border-gray-700"><span>☰ {k}</span>
      <span className="flex gap-3"><button type="button" onClick={() => swap(i, i - 1)}>↑</button><button type="button" onClick={() => swap(i, i + 1)}>↓</button><button type="button" onClick={() => out(cur.filter((x) => x !== k))}>Hide</button></span></div>))}
    {ALL.filter((x) => !cur.includes(x)).map((k) => (<div key={k} className="my-1 flex justify-between rounded border border-dashed p-2 text-gray-500 dark:border-gray-700"><span>{k} (hidden)</span><button type="button" onClick={() => out([...cur, k])}>Show</button></div>))}</div>);
}
