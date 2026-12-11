import { limited } from "@/lib/ratelimit";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { Subscriber } from "@/lib/models";
import { guard } from "@/lib/auth";
export async function POST(req: Request) {
  if (await limited("f:" + (req.headers.get("x-forwarded-for") || "x"), 20, 36e5)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
 const p = z.object({ email: z.string().email() }).safeParse(await req.json()); if (!p.success) return NextResponse.json({ error: "Invalid" }, { status: 400 }); await db(); await Subscriber.updateOne({ email: p.data.email.toLowerCase() }, { $set: { email: p.data.email.toLowerCase() } }, { upsert: true }); return NextResponse.json({ ok: true }); }
export async function GET() { const g = await guard("content"); if (g.err) return g.err; await db(); return NextResponse.json(await Subscriber.find().sort({ createdAt: -1 }).lean()); }
