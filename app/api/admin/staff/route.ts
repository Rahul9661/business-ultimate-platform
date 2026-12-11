import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { User, Audit } from "@/lib/models";
import { guard, audit } from "@/lib/auth";
const ROLES = ["superadmin", "admin", "manager", "sales", "content", "support"] as const;
const s = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8), role: z.enum(ROLES) });
export async function GET() { const g = await guard("staff"); if (g.err) return g.err; await db(); return NextResponse.json({ users: await User.find().select("-password").lean(), audit: await Audit.find().sort({ at: -1 }).limit(50).lean() }); }
export async function POST(req: Request) {
  const g = await guard("staff"); if (g.err) return g.err;
  const p = s.safeParse(await req.json()); if (!p.success) return NextResponse.json({ error: "Invalid (password min 8 chars)" }, { status: 400 });
  if (p.data.role === "superadmin" && g.s.role !== "superadmin") return NextResponse.json({ error: "Only superadmin can create superadmin" }, { status: 403 });
  await db(); try { await User.create({ ...p.data, email: p.data.email.toLowerCase(), password: await bcrypt.hash(p.data.password, 10) }); } catch { return NextResponse.json({ error: "Email exists" }, { status: 409 }); }
  await audit(g.s.name, "staff.create", p.data.email); return NextResponse.json({ ok: true });
}
export async function PATCH(req: Request) {
  const g = await guard("staff"); if (g.err) return g.err;
  const { id, role, active, password } = await req.json(); await db();
  const t: any = await User.findById(id); if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (id === g.s.id && (role || active === false)) return NextResponse.json({ error: "Cannot change your own role/status" }, { status: 400 });
  if ((t.role === "superadmin" || role === "superadmin") && g.s.role !== "superadmin") return NextResponse.json({ error: "Superadmin only" }, { status: 403 });
  if (role && ROLES.includes(role)) t.role = role; if (typeof active === "boolean") t.active = active; if (password && password.length >= 8) t.password = await bcrypt.hash(password, 10);
  await t.save(); await audit(g.s.name, "staff.update", t.email); return NextResponse.json({ ok: true });
}
