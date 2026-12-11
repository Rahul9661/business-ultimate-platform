"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
export default function Header({ name, logo, links }: { name: string; logo?: string; links: [string, string][] }) {
  const [open, setOpen] = useState(false); const [sc, setSc] = useState(false);
  useEffect(() => { const h = () => setSc(window.scrollY > 10); h(); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  return (<header className={`sticky top-0 z-40 transition-all duration-300 ${sc ? "bg-white/85 shadow-md backdrop-blur-lg dark:bg-gray-950/85" : "bg-white/60 backdrop-blur dark:bg-gray-950/50"}`}>
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
      <Link href="/" className="text-xl font-extrabold">{logo ? <img src={logo} alt={name} className="h-9" /> : <span className="grad-text">{name}</span>}</Link>
      <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
        {links.map(([l, h]) => <Link key={h} href={h} className="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[var(--brand)] after:transition-all after:duration-300 hover:after:w-full">{l}</Link>)}
        <Link href="/quote" className="btn !py-2">Get a Quote</Link></nav>
      <button className="text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? "✕" : "☰"}</button></div>
    {open && <nav className="flex animate-[fadeUp_.3s_ease_both] flex-col gap-3 border-t px-6 py-4 md:hidden dark:border-gray-800">
      {links.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}<Link href="/quote" className="btn" onClick={() => setOpen(false)}>Get a Quote</Link></nav>}
  </header>);
}
