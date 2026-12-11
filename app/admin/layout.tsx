import Link from "next/link";
export default function A({ children }: { children: React.ReactNode }) {
  return (<div className="mx-auto max-w-6xl px-6 py-6"><nav className="mb-6 flex gap-4 border-b pb-3 text-sm font-medium dark:border-gray-800">
    <Link href="/admin">Dashboard</Link><Link href="/admin/leads">Leads</Link><Link href="/admin/products">Products</Link><Link href="/admin/quotes">Quotes</Link><Link href="/admin/bookings">Bookings</Link><Link href="/admin/content">Content</Link><Link href="/admin/monitor">Monitor</Link><Link href="/admin/applications">Applications</Link><Link href="/admin/engage">Newsletter/Reviews</Link><Link href="/admin/reports">Reports</Link><Link href="/admin/notifications">Notifications</Link><Link href="/admin/staff">Staff</Link><Link href="/admin/settings">Settings</Link></nav>{children}</div>);
}
