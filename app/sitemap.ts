import { db } from "@/lib/db";
import { Product, Content } from "@/lib/models";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const u = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"; await db();
  const [p, c]: any[] = await Promise.all([Product.find({ status: "published" }).select("slug updatedAt").lean(), Content.find({ status: "published" }).select("type slug updatedAt").lean()]);
  const st = ["", "/products", "/contact", "/quote", "/booking", "/careers", "/reviews", "/c/blog", "/c/portfolio", "/c/case", "/c/team", "/c/faq", "/c/pricing", "/c/industry"].map((x) => ({ url: u + x, lastModified: new Date() }));
  return [...st, ...p.map((x: any) => ({ url: `${u}/products/${x.slug}`, lastModified: x.updatedAt })), ...c.map((x: any) => ({ url: `${u}/c/${x.type}/${x.slug}`, lastModified: x.updatedAt }))];
}
