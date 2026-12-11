import { limited } from "@/lib/ratelimit";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { Application } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
import { notify } from "@/lib/notify";
const s = z.object({ job: z.string().min(2).max(100), name: z.string().min(2).max(100), email: z.string().email(), phone: z.string().max(20).optional(), details: z.string().min(5).max(2000), resume: z.string().url().startsWith("https://res.cloudinary.com/").optional() });
export async function POST(req: Request) {
  if (await limited("f:" + (req.headers.get("x-forwarded-for") || "x"), 20, 36e5)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
 const p = s.safeParse(await req.json()); if (!p.success) return NextResponse.json({ error: "Invalid" }, { status: 400 }); await db(); const { job, resume, ...r } = p.data; await Application.create({ ...r, details: `[${job}] ${r.details}${resume ? " | Resume: " + resume : ""}` }); await notify("application", "New job application: " + r.name); return NextResponse.json({ ok: true }); }
export async function GET() { const g = await guard("leads"); if (g.err) return g.err; await db(); return NextResponse.json(await Application.find().sort({ createdAt: -1 }).limit(500).lean()); }
export async function PATCH(req: Request) { const g = await guard("leads"); if (g.err) return g.err; const { id, status } = await req.json(); await db(); if (status) await Application.findByIdAndUpdate(id, { status }); await audit(g.s.name, "application.update", id); return NextResponse.json({ ok: true }); }
