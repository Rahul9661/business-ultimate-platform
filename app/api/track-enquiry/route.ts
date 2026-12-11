import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Quote, Booking } from "@/lib/models";
import { isObjectId } from "@/lib/utils";
export async function GET(req: Request) { // needs both ID and email, so nobody can browse others' data
  const u = new URL(req.url); const id = u.searchParams.get("id") || "", email = (u.searchParams.get("email") || "").toLowerCase();
  if (!isObjectId(id)) return NextResponse.json({ error: "nf" }, { status: 404 });
  await db();
  for (const [kind, M] of [["Quote", Quote], ["Booking", Booking]] as const) { const x: any = await (M as any).findById(id).lean(); if (x && x.email.toLowerCase() === email) return NextResponse.json({ kind, status: x.status }); }
  return NextResponse.json({ error: "nf" }, { status: 404 });
}
