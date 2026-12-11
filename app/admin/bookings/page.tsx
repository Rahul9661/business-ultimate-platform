import Manage from "@/components/Manage";
export default function P() { return <Manage endpoint="/api/bookings" title="Bookings" statuses={["pending", "confirmed", "completed", "cancelled"]} />; }
