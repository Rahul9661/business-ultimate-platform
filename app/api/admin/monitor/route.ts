import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { db } from "@/lib/db";
import { guard } from "@/lib/auth";
export async function GET() {
  const g = await guard("analytics"); if (g.err) return g.err;
  const warn = Number(process.env.STORAGE_WARN_PCT || 80), out: any = { warnPct: warn, alerts: [] };
  try {
    await db(); const d = mongoose.connection.db!; const st: any = await d.command({ dbStats: 1 });
    const cols = await d.listCollections().toArray();
    const counts = await Promise.all(cols.map(async (c) => ({ name: c.name, count: await d.collection(c.name).estimatedDocumentCount() })));
    const limit = Number(process.env.ATLAS_LIMIT_MB || 512); const usedMB = +(st.storageSize / 1048576).toFixed(2);
    out.mongo = { status: "connected", usedMB, dataMB: +(st.dataSize / 1048576).toFixed(2), limitMB: limit, limitNote: "Plan limit comes from ATLAS_LIMIT_MB env (default 512 = M0). Remaining is an estimate.", remainingMB: +(limit - usedMB).toFixed(2), collections: counts };
    if ((usedMB / limit) * 100 >= warn) out.alerts.push(`MongoDB storage above ${warn}%`);
  } catch (e: any) { out.mongo = { status: "error", error: e.message }; }
  const { CLOUDINARY_CLOUD_NAME: c, CLOUDINARY_API_KEY: k, CLOUDINARY_API_SECRET: s } = process.env;
  if (!c || !k || !s) out.cloudinary = { status: "not configured" };
  else { try { const r = await fetch(`https://api.cloudinary.com/v1_1/${c}/usage`, { headers: { Authorization: "Basic " + Buffer.from(`${k}:${s}`).toString("base64") } }); const j = await r.json();
      if (!r.ok) throw new Error(j.error?.message || "API error");
      out.cloudinary = { status: "connected", plan: j.plan, storage: j.storage, bandwidth: j.bandwidth, transformations: j.transformations, resources: j.resources, credits: j.credits };
      const pct = j.storage?.used_percent ?? j.credits?.used_percent; if (pct >= warn) out.alerts.push(`Cloudinary usage above ${warn}%`);
    } catch (e: any) { out.cloudinary = { status: "error", error: e.message }; } }
  return NextResponse.json(out);
}
