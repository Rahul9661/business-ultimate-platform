import Link from "next/link";
import { db } from "@/lib/db";
import { Setting, Product, Content } from "@/lib/models";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import { STOCK } from "@/lib/stock";
export const dynamic = "force-dynamic";
const FEATURES = [["⚡", "Fast turnaround", "Quick responses and on-time delivery on every request."], ["💎", "Quality first", "Careful work and attention to detail from start to finish."], ["🤝", "Dedicated support", "A real team that stays with you after the work is done."]];
const STEPS = [["1", "Discover", "We listen to your needs and goals."], ["2", "Plan", "A clear scope, timeline and quote."], ["3", "Deliver", "We execute with regular updates."], ["4", "Support", "Ongoing help and improvements."]];
export default async function Home() {
  await db();
  const s: any = ((await Setting.findOne({ key: "site" }).lean()) as any)?.value || {};
  const items: any[] = await Product.find({ status: "published" }).sort({ featured: -1 }).limit(6).lean();
  const blocks: any[] = await Content.find({ type: { $in: ["testimonial", "logo", "faq"] }, status: "published" }).lean();
  const by = (t: string) => blocks.filter((b) => b.type === t);
  const ord = (k: string) => { const i = String(s.sectionOrder || "products,testimonial,logo,faq").split(",").map((x) => x.trim()).indexOf(k); return { order: i < 0 ? 99 : i, display: i < 0 ? "none" : undefined } as React.CSSProperties; };
  const logos = by("logo");
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: s.name, url: process.env.NEXT_PUBLIC_SITE_URL, telephone: s.phone }) }} />
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden text-white">
      <Img src={s.heroImage || STOCK.hero} eager className="absolute inset-0 -z-20 h-full w-full animate-[zoom_20s_ease-in-out_infinite_alternate] object-cover" />
      <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(120deg,rgba(0,0,0,.85),rgba(0,0,0,.4))" }} />
      <div className="absolute -left-20 top-20 -z-10 h-72 w-72 animate-[float_9s_ease-in-out_infinite] rounded-full opacity-40 blur-3xl" style={{ background: "var(--brand)" }} />
      <div className="absolute -right-10 bottom-10 -z-10 h-80 w-80 animate-[float_11s_ease-in-out_infinite_reverse] rounded-full bg-pink-500 opacity-30 blur-3xl" />
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <span className="mb-4 inline-block animate-[fadeUp_.7s_ease_both] rounded-full border border-white/30 px-4 py-1 text-sm backdrop-blur">{s.name || "Welcome"}</span>
        <h1 className="max-w-3xl animate-[fadeUp_.8s_.1s_ease_both] text-4xl font-extrabold leading-tight md:text-6xl">{s.heroTitle || "We help your business grow"}</h1>
        <p className="mt-5 max-w-xl animate-[fadeUp_.8s_.25s_ease_both] text-lg text-white/80">{s.tagline || "Set this text from Admin → Settings"}</p>
        <div className="mt-8 flex animate-[fadeUp_.8s_.4s_ease_both] flex-wrap gap-3"><Link className="btn" href="/quote">Request a Quote</Link><Link className="btn-ghost" href="/booking">Book a Consultation</Link></div>
      </div>
    </section>
    <section className="relative z-10 mx-auto -mt-14 grid max-w-6xl gap-5 px-6 md:grid-cols-3">
      {FEATURES.map(([i, t, d], n) => <Reveal key={t} delay={n * 120}><div className="card h-full p-6"><div className="mb-3 text-3xl">{i}</div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-gray-500">{d}</p></div></Reveal>)}
    </section>
    <section className="mx-auto mt-24 grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
      <Reveal><Img src={STOCK.about} alt="Our team" className="h-80 w-full rounded-3xl object-cover shadow-2xl" /></Reveal>
      <Reveal delay={150}><h2 className="text-3xl font-bold">Why choose <span className="grad-text">{s.name || "us"}</span>?</h2>
        <p className="mt-4 text-gray-500">{s.tagline || "We combine experience, transparency and care to deliver results you can rely on."}</p>
        <ul className="mt-5 space-y-2 text-sm">{["Clear, upfront quotations", "Quick replies and tracked enquiries", "Experienced, friendly team"].map((x) => <li key={x} className="flex gap-2"><span style={{ color: "var(--brand)" }}>✔</span>{x}</li>)}</ul>
        <Link href="/contact" className="btn mt-6">Talk to us</Link></Reveal>
    </section>
    <div className="flex flex-col">
      <section style={ord("products")} className="mx-auto mt-24 w-full max-w-6xl px-6">
        <Reveal><h2 className="mb-8 text-center text-3xl font-bold">Our <span className="grad-text">Products & Services</span></h2></Reveal>
        {!items.length && <p className="text-center text-gray-500">Add products from the admin panel.</p>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p, i) => (
          <Reveal key={p._id} delay={(i % 3) * 100}><Link href={`/products/${p.slug}`} className="card group block overflow-hidden">
            <div className="overflow-hidden"><Img src={p.image || STOCK.cards[i % STOCK.cards.length]} alt={p.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-110" /></div>
            <div className="p-5"><span className="text-xs uppercase tracking-wide text-gray-500">{p.category}</span><h3 className="font-semibold">{p.title}</h3><p className="mt-1 text-sm text-gray-500">{p.description?.slice(0, 90)}</p></div></Link></Reveal>))}</div>
      </section>
      {by("testimonial").length > 0 && <section style={ord("testimonial")} className="mx-auto mt-24 w-full max-w-5xl px-6"><Reveal><h2 className="mb-8 text-center text-3xl font-bold">What clients say</h2></Reveal>
        <div className="grid gap-5 md:grid-cols-2">{by("testimonial").map((t, i) => <Reveal key={t._id} delay={i * 100}><blockquote className="card h-full p-6"><span className="text-3xl" style={{ color: "var(--brand)" }}>“</span><p>{t.body || t.title}</p><footer className="mt-3 text-sm text-gray-500">— {t.title}</footer></blockquote></Reveal>)}</div></section>}
      {logos.length > 0 && <section style={ord("logo")} className="mx-auto mt-24 w-full max-w-5xl overflow-hidden px-6"><p className="mb-6 text-center text-sm uppercase tracking-widest text-gray-500">Trusted by</p>
        <div className="flex w-max animate-[marquee_25s_linear_infinite] items-center gap-14">{[...logos, ...logos].map((l, i) => l.image ? <img key={i} src={l.image} alt={l.title} loading="lazy" className="h-10 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" /> : <span key={i} className="whitespace-nowrap text-xl font-semibold text-gray-400">{l.title}</span>)}</div></section>}
      {by("faq").length > 0 && <section style={ord("faq")} className="mx-auto mt-24 w-full max-w-3xl px-6"><Reveal><h2 className="mb-6 text-center text-3xl font-bold">FAQ</h2></Reveal>
        {by("faq").map((f) => <details key={f._id} className="card mb-3 p-4"><summary className="cursor-pointer font-medium">{f.title}</summary><p className="mt-2 text-sm text-gray-500">{f.body}</p></details>)}</section>}
    </div>
    <section className="mx-auto mt-24 max-w-6xl px-6"><Reveal><h2 className="mb-8 text-center text-3xl font-bold">How we work</h2></Reveal>
      <div className="grid gap-5 md:grid-cols-4">{STEPS.map(([n, t, d], i) => <Reveal key={t} delay={i * 100}><div className="card h-full p-6 text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white" style={{ background: "var(--brand)" }}>{n}</div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-gray-500">{d}</p></div></Reveal>)}</div></section>
    <section className="relative isolate mx-auto mt-24 max-w-6xl overflow-hidden rounded-3xl px-6 py-16 text-center text-white">
      <Img src={STOCK.cta} className="absolute inset-0 -z-20 h-full w-full object-cover" /><div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(120deg,rgba(0,0,0,.8),rgba(0,0,0,.5))" }} />
      <h2 className="text-3xl font-bold">Ready to get started?</h2><p className="mx-auto mt-2 max-w-md text-white/80">Tell us what you need and get a quote quickly.</p>
      <div className="mt-6 flex justify-center gap-3"><Link href="/quote" className="btn">Request a Quote</Link><Link href="/contact" className="btn-ghost">Contact us</Link></div></section>
  </>);
}
