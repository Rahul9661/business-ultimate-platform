import { db } from "@/lib/db";
import { Content } from "@/lib/models";
import Form from "@/components/Form";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { STOCK } from "@/lib/stock";
export const dynamic = "force-dynamic";
export default async function P() {
  await db(); const jobs: any[] = await Content.find({ type: "job", status: "published" }).lean();
  return (<><PageHero title="Careers" sub="Join our growing team" img={STOCK.team} />
    <div className="mx-auto max-w-3xl px-6 py-10">
      {!jobs.length && <p className="text-gray-500">No openings right now. You can still send your details below.</p>}
      {jobs.map((j, i) => <Reveal key={j._id} delay={i * 80}><div className="card mt-4 p-5"><b>{j.title}</b><p className="mt-1 whitespace-pre-line text-sm text-gray-500">{j.body}</p></div></Reveal>)}
      <Form upload endpoint="/api/applications" event="Contact" title="Apply" fields={[["job", "text", "Position"], ["name", "text", "Name"], ["email", "email", "Email"], ["phone", "tel", "Phone"], ["details", "textarea", "About you"]]} />
    </div></>);
}
