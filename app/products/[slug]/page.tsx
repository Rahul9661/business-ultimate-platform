import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Product } from "@/lib/models";
import ViewContent from "@/components/ViewContent";
export const dynamic = "force-dynamic";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "";
export async function generateMetadata({ params }: { params: { slug: string } }) {
  await db(); const p: any = await Product.findOne({ slug: params.slug, status: "published" }).lean();
  if (!p) return {};
  const t = p.seoTitle || p.title, d = p.seoDescription || p.description?.slice(0, 160);
  return { title: t, description: d, alternates: { canonical: `${SITE}/products/${p.slug}` }, openGraph: { title: t, description: d, images: p.image ? [p.image] : [] } };
}
export default async function P({ params }: { params: { slug: string } }) {
  await db(); const p: any = await Product.findOneAndUpdate({ slug: params.slug, status: "published" }, { $inc: { views: 1 } }).lean();
  if (!p) notFound();
  const related: any[] = await Product.find({ status: "published", category: p.category, _id: { $ne: p._id } }).limit(3).lean();
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.title, description: p.description, image: p.image, category: p.category };
  return (<div className="mx-auto max-w-4xl px-6 py-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><ViewContent title={p.title} />
    <p className="text-sm text-gray-500">{p.category}{p.subcategory && ` › ${p.subcategory}`}</p><h1 className="text-3xl font-bold">{p.title}</h1>
    {p.image && <img src={p.image} alt={p.title} className="my-4 max-h-96 rounded-xl" />}
    <div className="flex flex-wrap gap-2">{p.gallery?.map((g: string) => <img key={g} src={g} alt="" loading="lazy" className="h-24 rounded-lg" />)}</div>
    <p className="my-4 whitespace-pre-line">{p.description}</p><p className="text-xl font-semibold">{p.price}</p>
    <div className="mt-4 flex gap-3"><Link href={`/contact?product=${p._id}`} className="btn">Enquire</Link><Link href="/quote" className="btn">Request a Quote</Link></div>
    {related.length > 0 && <><h2 className="mb-3 mt-10 text-xl font-bold">Related</h2><div className="grid gap-4 sm:grid-cols-3">{related.map((r) => <Link key={r._id} href={`/products/${r.slug}`} className="rounded-xl border p-4 dark:border-gray-800">{r.title}</Link>)}</div></>}
  </div>);
}
