import { limited } from "@/lib/ratelimit";
import { notify } from "@/lib/notify";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { Lead } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
const schema = z.object({ name: z.string().min(2).max(100), email: z.string().email(), phone: z.string().max(20).optional(), message: z.string().min(5).max(2000), source: z.string().optional(), productId: z.string().optional() });
export async function POST(req: Request) {
  if (await limited("f:" + (req.headers.get("x-forwarded-for") || "x"), 20, 36e5)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
 // public enquiry form
  const p = schema.safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  await db(); await Lead.create(p.data); await notify("lead", "New lead: " + p.data.name);
  return NextResponse.json({ ok: true });
}
export async function GET() {
  const g = await guard("leads"); if (g.err) return g.err;
  await db(); return NextResponse.json(await Lead.find().sort({ createdAt: -1 }).limit(500).lean());
}
export async function PATCH(req: Request) {
  const g = await guard("leads"); if (g.err) return g.err;
  const { id, status, assignedTo, note, followUpAt } = await req.json();
  await db();
  const upd: any = {}; if (status) upd.status = status; if (followUpAt !== undefined) upd.followUpAt = followUpAt || null; if (assignedTo !== undefined) upd.assignedTo = assignedTo;
  const q: any = { $set: upd }; if (note) q.$push = { notes: { text: String(note).slice(0, 1000), at: new Date() } };
  await Lead.findByIdAndUpdate(id, q);
  await audit(g.s.name, "lead.update", id);
  return NextResponse.json({ ok: true });
}
