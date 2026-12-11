import { limited } from "@/lib/ratelimit";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { User } from "@/lib/models";
import { sign, audit } from "@/lib/auth";
export async function POST(req: Request) {
  if (await limited("login:" + (req.headers.get("x-forwarded-for") || "x"), 10, 6e5)) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  const { email, password } = await req.json();
  await db();
  const u: any = await User.findOne({ email: String(email).toLowerCase(), active: true });
  if (!u || !(await bcrypt.compare(String(password), u.password))) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("token", await sign({ id: String(u._id), name: u.name, role: u.role }), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 604800 });
  await audit(u.name, "login");
  return res;
}
export async function DELETE() { const r = NextResponse.json({ ok: true }); r.cookies.delete("token"); return r; }
