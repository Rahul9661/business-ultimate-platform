import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Content } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
import { slugify } from "@/lib/utils";
export async function GET(req: Request) {
  const u = new URL(req.url); await db();
  if (u.searchParams.get("all")) { const g = await guard("content"); if (g.err) return g.err; return NextResponse.json(await Content.find().sort({ createdAt: -1 }).lean()); }
  return NextResponse.json(await Content.find({ type: u.searchParams.get("type"), status: "published" }).lean());
}
export async function POST(req: Request) { const g = await guard("content"); if (g.err) return g.err; const b = await req.json(); if (!b.title || !b.type) return NextResponse.json({ error: "Missing" }, { status: 400 }); await db(); const c = await Content.create({ ...b, slug: slugify(b.title) }); await audit(g.s.name, "content.create", b.title); return NextResponse.json(c); }
export async function PATCH(req: Request) { const g = await guard("content"); if (g.err) return g.err; const { id, ...r } = await req.json(); await db(); await Content.findByIdAndUpdate(id, r); await audit(g.s.name, "content.update", id); return NextResponse.json({ ok: true }); }
export async function DELETE(req: Request) { const g = await guard("content"); if (g.err) return g.err; const { id } = await req.json(); await db(); await Content.findByIdAndDelete(id); await audit(g.s.name, "content.delete", id); return NextResponse.json({ ok: true }); }
