import { limited } from "@/lib/ratelimit";
import { notify } from "@/lib/notify";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { Quote } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
const s = z.object({ name: z.string().min(2).max(100), email: z.string().email(), phone: z.string().max(20).optional(), details: z.string().min(5).max(2000) });
export async function POST(req: Request) {
  if (await limited("f:" + (req.headers.get("x-forwarded-for") || "x"), 20, 36e5)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
 const p = s.safeParse(await req.json()); if (!p.success) return NextResponse.json({ error: "Invalid" }, { status: 400 }); await db(); const q = await Quote.create(p.data); await notify("quote", "New quote request: " + p.data.name); return NextResponse.json({ id: String(q._id) }); }
export async function GET() { const g = await guard("leads"); if (g.err) return g.err; await db(); return NextResponse.json(await Quote.find().sort({ createdAt: -1 }).limit(500).lean()); }
export async function PATCH(req: Request) { const g = await guard("leads"); if (g.err) return g.err; const { id, status, amount, assignedTo } = await req.json(); const u: any = {}; if (status) u.status = status; if (amount !== undefined) u.amount = amount; if (assignedTo !== undefined) u.assignedTo = assignedTo; await db(); await Quote.findByIdAndUpdate(id, u); await audit(g.s.name, "quote.update", id); return NextResponse.json({ ok: true }); }
