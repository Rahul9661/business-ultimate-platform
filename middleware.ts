import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
export async function middleware(r: NextRequest) {
  if (r.nextUrl.pathname === "/admin/login") return NextResponse.next();
  const t = r.cookies.get("token")?.value;
  try { await jwtVerify(t!, new TextEncoder().encode(process.env.JWT_SECRET!)); return NextResponse.next(); }
  catch { return NextResponse.redirect(new URL("/admin/login", r.url)); }
}
export const config = { matcher: ["/admin/:path*"] };
