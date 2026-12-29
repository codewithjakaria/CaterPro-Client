import DashboardLayout, { type DashboardLink } from "@/components/dashboard/shared/layout";

const links: DashboardLink[] = [
  { label: "Overview", href: "#overview", icon: "overview" },
  { label: "Bookings", href: "#bookings", icon: "bookings" },
  { label: "Profile", href: "#profile", icon: "profile" },
];

export default function DashboardPreview() {
  return (
    <DashboardLayout title="Dashboard" subtitle="Layout preview" profile={{ name: "Sample Customer", caption: "Customer preview" }} links={links}>
      <section id="overview" className="scroll-mt-24">
        <p className="text-sm font-semibold text-saffron-dark">Workspace preview</p>
        <h1 className="mt-2 text-3xl font-medium text-emerald-deep sm:text-4xl">Dashboard overview</h1>
        <p className="mt-3 text-ink-secondary">A sample view of the dashboard layout.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[["Bookings", "—"], ["Upcoming events", "—"], ["Completed", "—"]].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 shadow-luxury">
              <p className="text-sm text-dashboard-muted">{label}</p>
              <p className="mt-3 font-display text-3xl font-semibold text-emerald-deep">{value}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="bookings" className="mt-8 scroll-mt-24 rounded-2xl border border-dashboard-line bg-dashboard-surface p-6">
        <h2 className="text-2xl font-medium text-emerald-deep">Bookings</h2>
        <p className="mt-2 text-sm text-ink-secondary">Booking content can appear here.</p>
      </section>
      <section id="profile" className="mt-6 scroll-mt-24 rounded-2xl border border-dashboard-line bg-dashboard-surface p-6">
        <h2 className="text-2xl font-medium text-emerald-deep">Profile</h2>
        <p className="mt-2 text-sm text-ink-secondary">Sample Customer · Customer preview</p>
      </section>
    </DashboardLayout>
  );
}
