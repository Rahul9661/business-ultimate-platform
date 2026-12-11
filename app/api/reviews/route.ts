import { limited } from "@/lib/ratelimit";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { Review } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
const s = z.object({ name: z.string().min(2).max(80), rating: z.coerce.number().min(1).max(5), text: z.string().min(5).max(1000) });
export async function POST(req: Request) {
  if (await limited("f:" + (req.headers.get("x-forwarded-for") || "x"), 20, 36e5)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
 const p = s.safeParse(await req.json()); if (!p.success) return NextResponse.json({ error: "Invalid" }, { status: 400 }); await db(); await Review.create(p.data); return NextResponse.json({ ok: true }); }
export async function GET(req: Request) { await db(); if (new URL(req.url).searchParams.get("all")) { const g = await guard("content"); if (g.err) return g.err; return NextResponse.json(await Review.find().sort({ createdAt: -1 }).lean()); } return NextResponse.json(await Review.find({ status: "approved" }).sort({ createdAt: -1 }).lean()); }
export async function PATCH(req: Request) { const g = await guard("content"); if (g.err) return g.err; const { id, status } = await req.json(); await db(); await Review.findByIdAndUpdate(id, { status }); await audit(g.s.name, "review." + status, id); return NextResponse.json({ ok: true }); }
