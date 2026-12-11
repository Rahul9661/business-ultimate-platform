"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { STOCK } from "@/lib/stock";
export default function T() {
  const [r, setR] = useState<any>(null);
  async function go(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const d: any = Object.fromEntries(new FormData(e.currentTarget)); const x = await fetch(`/api/track-enquiry?id=${d.id}&email=${encodeURIComponent(d.email)}`); setR(x.ok ? await x.json() : { error: "Not found" }); }
  return (<><PageHero title="Track Enquiry" sub="Enter your tracking ID and email to see the status." img={STOCK.track} /><div className="card mx-auto my-10 max-w-lg space-y-4 p-8">
    <form onSubmit={go} className="space-y-3"><input name="id" required placeholder="Tracking ID" className="inp" /><input name="email" type="email" required placeholder="Email used" className="inp" /><button className="btn">Check</button></form>
    {r && <p className="rounded-lg border p-4">{r.error || `${r.kind}: ${r.status}`}</p>}</div></>);
}
