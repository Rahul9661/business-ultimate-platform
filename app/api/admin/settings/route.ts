import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Setting } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
export async function GET() { await db(); const s = await Setting.findOne({ key: "site" }).lean(); return NextResponse.json((s as any)?.value || {}); }
export async function PUT(req: Request) {
  const g = await guard("content"); if (g.err) return g.err;
  await db(); await Setting.findOneAndUpdate({ key: "site" }, { value: await req.json() }, { upsert: true });
  await audit(g.s.name, "settings.update");
  return NextResponse.json({ ok: true });
}
