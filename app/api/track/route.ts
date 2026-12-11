import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Event } from "@/lib/models";
export async function POST(req: Request) { // real analytics events; no personal data stored
  const b = await req.json(); const ua = req.headers.get("user-agent") || "";
  await db();
  await Event.create({ type: String(b.type).slice(0, 30), path: String(b.path || "").slice(0, 200), label: String(b.label || "").slice(0, 100), ref: String(b.ref || "").slice(0, 200), vid: String(b.vid || "").slice(0, 40), country: (req.headers.get("x-vercel-ip-country") || "").slice(0, 2), device: /mobile/i.test(ua) ? "mobile" : "desktop", browser: /edg/i.test(ua) ? "Edge" : /chrome/i.test(ua) ? "Chrome" : /firefox/i.test(ua) ? "Firefox" : /safari/i.test(ua) ? "Safari" : "Other" });
  return NextResponse.json({ ok: true });
}
