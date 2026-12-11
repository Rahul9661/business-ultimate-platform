import Link from "next/link";
import { db } from "@/lib/db";
import { Content } from "@/lib/models";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { STOCK } from "@/lib/stock";
export const dynamic = "force-dynamic";
export default async function C({ params }: { params: { type: string } }) {
  await db(); const items: any[] = await Content.find({ type: params.type, status: "published" }).sort({ createdAt: -1 }).lean();
  const t = params.type.charAt(0).toUpperCase() + params.type.slice(1);
  return (<><PageHero title={t} sub="Latest from our team" img={params.type === "team" ? STOCK.team : STOCK.blog} />
    <div className="mx-auto max-w-6xl px-6 py-10">{!items.length && <p className="text-gray-500">Nothing published yet.</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((i, n) => (<Reveal key={i._id} delay={(n % 3) * 100}><article className="card group h-full overflow-hidden">
        <div className="overflow-hidden"><Img src={i.image || STOCK.cards[n % STOCK.cards.length]} alt={i.title} className="h-44 w-full object-cover transition duration-500 group-hover:scale-110" /></div>
        <div className="p-5"><Link href={`/c/${i.type}/${i.slug}`}><h2 className="text-lg font-semibold">{i.title}</h2></Link><p className="mt-2 line-clamp-3 text-sm text-gray-500">{i.body}</p>
          <Link href={`/c/${i.type}/${i.slug}`} className="mt-3 inline-block text-sm font-medium" style={{ color: "var(--brand)" }}>Read more →</Link></div></article></Reveal>))}</div></div></>);
}
