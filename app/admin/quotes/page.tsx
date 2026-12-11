import Manage from "@/components/Manage";
export default function P() { return <Manage endpoint="/api/quotes" title="Quotes" statuses={["pending", "sent", "approved", "rejected"]} quote />; }
