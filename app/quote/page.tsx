import Form from "@/components/Form";
import PageHero from "@/components/PageHero";
import { STOCK } from "@/lib/stock";
export default function P() { return <><PageHero title="Request a Quote" sub="Tell us what you need — we'll get back with a quotation." img={STOCK.form} /><Form endpoint="/api/quotes" event="Lead" title="Your details" fields={[["name", "text", "Name"], ["email", "email", "Email"], ["phone", "tel", "Phone"], ["details", "textarea", "What do you need?"]]} /></>; }
