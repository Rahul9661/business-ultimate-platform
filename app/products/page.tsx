import Link from "next/link";
import { db } from "@/lib/db";
import { Product } from "@/lib/models";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { STOCK } from "@/lib/stock";
export const dynamic = "force-dynamic";
export default async function Products({ searchParams }: { searchParams: { q?: string; cat?: string } }) {
  await db();
  const f: any = { status: "published" };
  if (searchParams.cat) f.category = searchParams.cat;
  if (searchParams.q) f.$or = [{ title: new RegExp(searchParams.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") }, { slug: searchParams.q }];
  const items: any[] = await Product.find(f).lean();
  const cats: string[] = (await Product.distinct("category", { status: "published" })).filter(Boolean);
  return (<>
    <PageHero title="Products & Services" sub="Browse what we offer and send an enquiry in one click." img={STOCK.products} />
    <div className="mx-auto max-w-6xl px-6 py-10">
      <form className="mb-4 flex gap-2"><input name="q" defaultValue={searchParams.q} placeholder="Search..." className="inp max-w-xs" /><button className="btn">Search</button></form>
      <div className="mb-8 flex flex-wrap gap-2 text-sm"><Link href="/products" className="rounded-full border px-3 py-1 dark:border-gray-700">All</Link>{cats.map((c) => <Link key={c} href={`/products?cat=${encodeURIComponent(c)}`} className="rounded-full border px-3 py-1 transition hover:text-white dark:border-gray-700" style={{ borderColor: searchParams.cat === c ? "var(--brand)" : undefined }}>{c}</Link>)}</div>
      {!items.length && <p className="text-gray-500">No items found.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p, i) => (
        <Reveal key={p._id} delay={(i % 3) * 100}><div className="card group overflow-hidden">
          <Link href={`/products/${p.slug}`} className="block overflow-hidden"><Img src={p.image || STOCK.cards[i % STOCK.cards.length]} alt={p.title} className="h-52 w-full object-cover transition duration-500 group-hover:scale-110" /></Link>
          <div className="p-5"><span className="text-xs uppercase tracking-wide text-gray-500">{p.category}</span>
            <Link href={`/products/${p.slug}`}><h3 className="font-semibold">{p.title}</h3></Link><p className="my-2 text-sm text-gray-500">{p.description?.slice(0, 100)}</p>
            <div className="flex items-center justify-between"><span className="font-medium">{p.price}</span><Link href={`/contact?product=${p._id}`} className="btn !py-1.5 text-sm">Enquire</Link></div></div></div></Reveal>))}</div>
    </div></>);
}
