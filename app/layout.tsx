import "./globals.css";
import Link from "next/link";
import { Inter } from "next/font/google";
import Track from "./Track";
import Subscribe from "@/components/Subscribe";
import Pixel from "@/components/Pixel";
import Header from "@/components/Header";
import { db } from "@/lib/db";
import { Setting } from "@/lib/models";
const inter = Inter({ subsets: ["latin"] });
const getSite = async () => { await db(); return (((await Setting.findOne({ key: "site" }).lean()) as any)?.value || {}) as any; };
export async function generateMetadata() {
  const s = await getSite(); const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return { metadataBase: new URL(site), title: { default: s.name || "Business", template: "%s | " + (s.name || "Business") }, description: s.tagline || "Professional business website", openGraph: { title: s.name || "Business", description: s.tagline, type: "website" } };
}
const DEFAULT: [string, string][] = [["Home", "/"], ["Products", "/products"], ["Blog", "/c/blog"], ["Book", "/booking"], ["Careers", "/careers"], ["Reviews", "/reviews"], ["Track", "/track"], ["Contact", "/contact"]];
export default async function Root({ children }: { children: React.ReactNode }) {
  const s = await getSite();
  const links: [string, string][] = s.nav ? String(s.nav).split(",").map((x: string) => x.split("|")).filter((a: string[]) => a[1]).map((a: string[]) => [a[0].trim(), a[1].trim()] as [string, string]) : DEFAULT;
  const wa = s.whatsapp ? String(s.whatsapp).replace(/\D/g, "") : "";
  return (
    <html lang="en" className="scroll-smooth"><body className={`${inter.className} min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100`} style={{ ["--brand" as any]: s.color || "#4f46e5", fontFamily: s.font || undefined }}>
      {s.banner && <div className="p-2 text-center text-sm text-white" style={{ background: "var(--brand)" }}>{s.banner}</div>}
      <Header name={s.name || "Business"} logo={s.logo} links={links} />
      <main>{children}</main>
      <footer className="mt-24 border-t bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-4">
          <div><b className="text-lg">{s.name || "Business"}</b><p className="mt-2 text-sm text-gray-500">{s.tagline}</p></div>
          <div><b>Quick links</b><ul className="mt-2 space-y-1 text-sm text-gray-500">{links.slice(0, 6).map(([l, h]) => <li key={h}><Link href={h} className="hover:underline">{l}</Link></li>)}<li><Link href="/admin" className="hover:underline">Admin</Link></li></ul></div>
          <div className="text-sm text-gray-500"><b className="text-base text-inherit">Contact</b><p className="mt-2">{s.phone}</p><p>{s.email}</p>{s.phones && <p>{s.phones}</p>}<p>{s.hours}</p>{s.holidays && <p>Holidays: {s.holidays}</p>}<p className="whitespace-pre-line">{s.locations}</p></div>
          <div><b>Stay updated</b><Subscribe /><div className="mt-3 flex flex-wrap gap-2 text-sm">{(s.social || "").split(",").filter(Boolean).map((u: string) => <a key={u} href={u.trim()} target="_blank" rel="noopener noreferrer" className="underline">{u.trim().replace(/^https?:\/\/(www\.)?/, "")}</a>)}</div></div>
        </div>
        <p className="border-t py-4 text-center text-xs text-gray-500 dark:border-gray-800">© {new Date().getFullYear()} {s.name || "Business"}. All rights reserved.</p>
      </footer>
      {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 animate-[pulseGlow_2s_infinite] items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-xl transition hover:scale-110">💬</a>}
      <Track /><Pixel id={s.pixelEnabled ? s.pixelId : ""} />
    </body></html>
  );
}
