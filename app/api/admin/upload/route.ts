import { NextResponse } from "next/server";
import crypto from "crypto";
import { guard } from "@/lib/auth";
export async function POST(req: Request) {
  const g = await guard("content"); if (g.err) return g.err;
  const { CLOUDINARY_CLOUD_NAME: c, CLOUDINARY_API_KEY: k, CLOUDINARY_API_SECRET: s } = process.env;
  if (!c || !k || !s) return NextResponse.json({ error: "Cloudinary not configured" }, { status: 503 });
  const f = (await req.formData()).get("file") as File | null;
  if (!f || !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(f.type) || f.size > 5e6) return NextResponse.json({ error: "Only jpg/png/webp/gif up to 5MB" }, { status: 400 });
  const ts = Math.floor(Date.now() / 1000), folder = "bizplatform";
  const sig = crypto.createHash("sha1").update(`folder=${folder}&timestamp=${ts}${s}`).digest("hex");
  const fd = new FormData(); fd.append("file", f); fd.append("api_key", k); fd.append("timestamp", String(ts)); fd.append("folder", folder); fd.append("signature", sig);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${c}/image/upload`, { method: "POST", body: fd }); const j = await r.json();
  return r.ok ? NextResponse.json({ url: j.secure_url }) : NextResponse.json({ error: j.error?.message || "Upload failed" }, { status: 502 });
}
