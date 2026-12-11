import Manage from "@/components/Manage";
export default function P() { return <Manage endpoint="/api/applications" title="Job Applications" statuses={["new", "reviewing", "shortlisted", "rejected", "hired"]} />; }
