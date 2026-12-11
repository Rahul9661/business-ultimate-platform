"use client";
import { useEffect, useState } from "react";
import SectionOrder from "@/components/SectionOrder";
import Upload from "@/components/Upload";
export default function S() {
  const [s, setS] = useState<any>({}); const [m, setM] = useState("");
  useEffect(() => { fetch("/api/admin/settings").then((r) => r.json()).then(setS); }, []);
  const f = (k: string, ph: string) => <label className="block text-sm">{ph}<input className="inp mt-1" value={s[k] || ""} onChange={(e) => setS({ ...s, [k]: e.target.value })} /></label>;
  async function save() { const r = await fetch("/api/admin/settings", { method: "PUT", body: JSON.stringify(s) }); setM(r.ok ? "Saved" : "Not allowed"); }
  return (<div className="max-w-lg space-y-3"><h1 className="text-2xl font-bold">Website Settings</h1>{f("name", "Business name")}{f("tagline", "Tagline")}{f("heroTitle", "Hero title")}{f("color", "Brand color (#hex)")}{f("font", "Font family (e.g. Georgia, serif)")}{f("heroImage", "Hero image URL (optional)")}{f("banner", "Top banner text")}<SectionOrder value={s.sectionOrder} onChange={(v) => setS({ ...s, sectionOrder: v })} />{f("nav", "Menu (Label|/path, Label|/path ...)")}<div className="text-sm">Logo: <Upload onDone={(u) => setS({ ...s, logo: u })} />{s.logo && " ✓ uploaded"}</div>{f("phone", "Phone")}{f("email", "Email")}{f("hours", "Business hours")}{f("holidays", "Holidays")}{f("phones", "Other phone numbers")}{f("locations", "Locations (separate with commas)")}{f("whatsapp", "WhatsApp number")}{f("social", "Social links (comma-separated URLs)")}{f("pixelId", "Meta Pixel ID")}
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!s.pixelEnabled} onChange={(e) => setS({ ...s, pixelEnabled: e.target.checked })} />Enable Meta Pixel (loads only after visitor consent)</label>
    <p className="text-xs text-gray-500">Pixel status: {s.pixelEnabled && s.pixelId ? "Active (PageView, Lead, Contact events; no personal data sent)" : "Off"}</p>
    <button className="btn" onClick={save}>Save</button> {m}</div>);
}
