import Form from "@/components/Form";
import PageHero from "@/components/PageHero";
import { STOCK } from "@/lib/stock";
export default function P() { return <><PageHero title="Book a Consultation" sub="Pick a date and time that suits you." img={STOCK.contact} /><Form endpoint="/api/bookings" event="Contact" title="Booking details" fields={[["name", "text", "Name"], ["email", "email", "Email"], ["phone", "tel", "Phone"], ["date", "date", "Date"], ["time", "time", "Time"], ["details", "textarea", "Topic"]]} /></>; }
