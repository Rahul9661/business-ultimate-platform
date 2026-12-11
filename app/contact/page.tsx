"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { STOCK } from "@/lib/stock";
export default function Contact() {
  const [st, setSt] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt("sending");
    const d: any = Object.fromEntries(new FormData(e.currentTarget));
    d.source = "contact-form"; d.productId = new URLSearchParams(location.search).get("product") || undefined;
    const r = await fetch("/api/leads", { method: "POST", body: JSON.stringify(d) });
    setSt(r.ok ? "ok" : "err"); if (r.ok) (window as any).fbq?.("track", "Lead"); if (r.ok) e.currentTarget.reset();
  }
  return (<><PageHero title="Contact Us" sub="We usually reply within one business day." img={STOCK.contact} /><form onSubmit={submit} className="card mx-auto my-10 max-w-lg space-y-4 p-8">
    <h2 className="text-2xl font-bold">Send us a message</h2>
    <input name="name" required placeholder="Name" className="inp" /><input name="email" type="email" required placeholder="Email" className="inp" />
    <input name="phone" placeholder="Phone" className="inp" /><textarea name="message" required minLength={5} rows={5} placeholder="Message" className="inp" />
    <button className="btn" disabled={st === "sending"}>Send</button>
    {st === "ok" && <p className="text-green-600">Thanks! We will contact you soon.</p>}{st === "err" && <p className="text-red-600">Something went wrong. Check your inputs.</p>}
  </form></>);
}
