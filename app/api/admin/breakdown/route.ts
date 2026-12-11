import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Event, Lead } from "@/lib/models";
import { guard } from "@/lib/auth";
export async function GET(req: Request) {
  const g = await guard("analytics"); if (g.err) return g.err;
  const since = new Date(Date.now() - Number(new URL(req.url).searchParams.get("days") || 30) * 864e5); await db();
  const pv = { $match: { type: "pageview", at: { $gte: since } } }; const top = (f: string) => [pv, { $group: { _id: f, v: { $sum: 1 } } }, { $sort: { v: -1 } }, { $limit: 10 }];
  const [devices, browsers, sources, staff, status, clicks] = await Promise.all([
    Event.aggregate(top("$device") as any), Event.aggregate(top("$browser") as any), Event.aggregate(top("$ref") as any),
    Lead.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: { $ifNull: ["$assignedTo", ""] }, total: { $sum: 1 }, converted: { $sum: { $cond: [{ $eq: ["$status", "converted"] }, 1, 0] } } } }]),
    Lead.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: "$status", v: { $sum: 1 } } }]),
    Event.aggregate([{ $match: { type: "click", at: { $gte: since } } }, { $group: { _id: "$label", v: { $sum: 1 } } }, { $sort: { v: -1 } }, { $limit: 10 }]),
  ]);
  const countries = await Event.aggregate([pv, { $group: { _id: "$country", v: { $sum: 1 } } }, { $sort: { v: -1 } }, { $limit: 10 }] as any);
  const uniques = (await Event.distinct("vid", { type: "pageview", at: { $gte: since } })).filter(Boolean).length;
  const products = await Event.aggregate([{ $match: { type: "product", at: { $gte: since } } }, { $group: { _id: "$label", v: { $sum: 1 } } }, { $sort: { v: -1 } }, { $limit: 10 }]);
  return NextResponse.json({ devices, browsers, sources, staff, status, clicks, uniques, products, countries });
}
