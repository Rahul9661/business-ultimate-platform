import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Event, Lead } from "@/lib/models";
import { guard } from "@/lib/auth";
export async function GET(req: Request) {
  const g = await guard("analytics"); if (g.err) return g.err;
  const days = Number(new URL(req.url).searchParams.get("days") || 30);
  const since = new Date(Date.now() - days * 864e5);
  await db();
  const [views, clicks, leads, converted, daily, pages, leadsDaily] = await Promise.all([
    Event.countDocuments({ type: "pageview", at: { $gte: since } }),
    Event.countDocuments({ type: "click", at: { $gte: since } }),
    Lead.countDocuments({ createdAt: { $gte: since } }),
    Lead.countDocuments({ createdAt: { $gte: since }, status: "converted" }),
    Event.aggregate([{ $match: { type: "pageview", at: { $gte: since } } }, { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$at" } }, v: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
    Event.aggregate([{ $match: { type: "pageview", at: { $gte: since } } }, { $group: { _id: "$path", v: { $sum: 1 } } }, { $sort: { v: -1 } }, { $limit: 8 }]),
    Lead.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, v: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
  ]);
  return NextResponse.json({ views, clicks, leads, converted, rate: leads ? +((converted / leads) * 100).toFixed(1) : 0, daily, pages, leadsDaily });
}
