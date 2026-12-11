import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { Audit } from "./models";
const key = () => new TextEncoder().encode(process.env.JWT_SECRET!);
import { PERMS } from "./perms";
export { PERMS };
export const sign = (p: object) => new SignJWT(p as any).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
export async function session() {
  const t = cookies().get("token")?.value;
  if (!t) return null;
  try { return (await jwtVerify(t, key())).payload as any; } catch { return null; }
}
// Server-side RBAC: returns session or a 401/403 response
export async function guard(mod: string) {
  const s = await session();
  if (!s) return { err: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const p = PERMS[s.role] || [];
  if (!p.includes("*") && !p.includes(mod)) return { err: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  return { s };
}
export const audit = (user: string, action: string, target = "") => Audit.create({ user, action, target });
