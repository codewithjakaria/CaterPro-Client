import type { ReactNode } from "react";
import DashboardLayout from "@/components/dashboard/shared/layout";

const links = [
  { label: "My packages", href: "/dashboard/manager/packages", icon: "packages" as const },
  { label: "Booking requests", href: "/dashboard/manager/requests", icon: "requests" as const },
  { label: "Confirmed events", href: "/dashboard/manager/events", icon: "bookings" as const },
];

export default function ManagerLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout title="Manager dashboard" subtitle="Catering workspace"
      profile={{ name: "Manager", caption: "Catering workspace" }} links={links}>
      {children}
    </DashboardLayout>
  );
}
