import { NextResponse } from "next/server";
import crypto from "crypto";
import { limited } from "@/lib/ratelimit";
const OK = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
export async function POST(req: Request) {
  if (await limited("up:" + (req.headers.get("x-forwarded-for") || "x"), 5, 36e5)) return NextResponse.json({ error: "Too many uploads" }, { status: 429 });
  const { CLOUDINARY_CLOUD_NAME: c, CLOUDINARY_API_KEY: k, CLOUDINARY_API_SECRET: s } = process.env;
  if (!c || !k || !s) return NextResponse.json({ error: "Uploads not configured" }, { status: 503 });
  const f = (await req.formData()).get("file") as File | null;
  if (!f || !OK.includes(f.type) || f.size > 3e6) return NextResponse.json({ error: "PDF/DOC/DOCX up to 3MB only" }, { status: 400 });
  const ts = Math.floor(Date.now() / 1000), folder = "resumes";
  const sig = crypto.createHash("sha1").update(`folder=${folder}&timestamp=${ts}${s}`).digest("hex");
  const fd = new FormData(); fd.append("file", f); fd.append("api_key", k); fd.append("timestamp", String(ts)); fd.append("folder", folder); fd.append("signature", sig);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${c}/raw/upload`, { method: "POST", body: fd }); const j = await r.json();
  return r.ok ? NextResponse.json({ url: j.secure_url }) : NextResponse.json({ error: "Upload failed" }, { status: 502 });
}
