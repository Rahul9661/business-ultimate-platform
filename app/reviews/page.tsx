import { db } from "@/lib/db";
import { Review } from "@/lib/models";
import Form from "@/components/Form";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { STOCK } from "@/lib/stock";
export const dynamic = "force-dynamic";
export default async function P() {
  await db(); const r: any[] = await Review.find({ status: "approved" }).sort({ createdAt: -1 }).lean();
  return (<><PageHero title="Customer Reviews" sub="What our customers say about us" img={STOCK.team} />
    <div className="mx-auto max-w-3xl px-6 py-10">
      {!r.length && <p className="text-gray-500">No reviews yet. Be the first!</p>}
      {r.map((x, i) => <Reveal key={x._id} delay={i * 80}><div className="card mt-4 p-5"><span style={{ color: "#f59e0b" }}>{"★".repeat(x.rating)}</span> <b>{x.name}</b><p className="mt-1 text-sm">{x.text}</p></div></Reveal>)}
      <Form endpoint="/api/reviews" event="Contact" title="Leave a review" fields={[["name", "text", "Name"], ["rating", "number", "Rating 1-5"], ["text", "textarea", "Your review"]]} />
    </div></>);
}
