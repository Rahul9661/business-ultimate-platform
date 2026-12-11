import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Product } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
import { slugify } from "@/lib/utils";
export async function GET(req: Request) {
  await db();
  const all = new URL(req.url).searchParams.get("all");
  if (all) { const g = await guard("products"); if (g.err) return g.err; return NextResponse.json(await Product.find().sort({ createdAt: -1 }).lean()); }
  return NextResponse.json(await Product.find({ status: "published" }).sort({ featured: -1 }).lean());
}
export async function POST(req: Request) {
  const g = await guard("products"); if (g.err) return g.err;
  const b = await req.json();
  if (!b.title) return NextResponse.json({ error: "Title required" }, { status: 400 });
  await db();
  const slug = slugify(b.title) + "-" + Date.now().toString(36);
  const p = await Product.create({ ...b, gallery: String(b.gallery || "").split(",").map((x: string) => x.trim()).filter(Boolean), slug });
  await audit(g.s.name, "product.create", b.title);
  return NextResponse.json(p);
}
export async function PATCH(req: Request) {
  const g = await guard("products"); if (g.err) return g.err;
  const { id, ...rest } = await req.json(); await db();
  await Product.findByIdAndUpdate(id, rest); await audit(g.s.name, "product.update", id);
  return NextResponse.json({ ok: true });
}
export async function DELETE(req: Request) {
  const g = await guard("products"); if (g.err) return g.err;
  const { id } = await req.json(); await db();
  await Product.findByIdAndDelete(id); await audit(g.s.name, "product.delete", id);
  return NextResponse.json({ ok: true });
}
