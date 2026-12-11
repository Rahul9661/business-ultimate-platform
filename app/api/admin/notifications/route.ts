import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Notification, Lead } from "@/lib/models";
import { guard } from "@/lib/auth";
export async function GET() {
  const g = await guard("leads"); if (g.err) return g.err; await db();
  const due = await Lead.find({ followUpAt: { $lte: new Date(Date.now() + 864e5) }, status: { $nin: ["converted", "lost"] } }).sort({ followUpAt: 1 }).lean();
  return NextResponse.json({ notifications: await Notification.find().sort({ createdAt: -1 }).limit(100).lean(), due });
}
export async function PATCH() { const g = await guard("leads"); if (g.err) return g.err; await db(); await Notification.updateMany({ read: false }, { read: true }); return NextResponse.json({ ok: true }); }
