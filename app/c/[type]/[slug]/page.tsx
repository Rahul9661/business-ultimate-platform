import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Content } from "@/lib/models";
export const dynamic = "force-dynamic";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "";
const find = async (type: string, slug: string) => { await db(); return (await Content.findOne({ type, slug, status: "published" }).lean()) as any; };
export async function generateMetadata({ params }: { params: { type: string; slug: string } }) {
  const c = await find(params.type, params.slug); if (!c) return {};
  const t = c.seoTitle || c.title, d = c.seoDescription || c.body?.slice(0, 160);
  return { title: t, description: d, alternates: { canonical: `${SITE}/c/${c.type}/${c.slug}` }, openGraph: { title: t, description: d, images: c.image ? [c.image] : [] } };
}
export default async function P({ params }: { params: { type: string; slug: string } }) {
  const c = await find(params.type, params.slug); if (!c) notFound();
  const ld = { "@context": "https://schema.org", "@type": c.type === "blog" ? "BlogPosting" : "WebPage", headline: c.title, datePublished: c.createdAt, image: c.image };
  return (<article className="mx-auto max-w-3xl px-6 py-10"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <h1 className="mb-4 text-3xl font-bold">{c.title}</h1>{c.image && <img src={c.image} alt={c.title} className="mb-4 rounded-xl" />}<p className="whitespace-pre-line">{c.body}</p></article>);
}
