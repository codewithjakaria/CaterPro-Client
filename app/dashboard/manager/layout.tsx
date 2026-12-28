import type { ReactNode } from "react";
import DashboardLayout from "@/components/dashboard-layout";

const links = [
  { label: "My packages", href: "/dashboard/manager/packages", icon: "packages" as const },
];

export default function ManagerLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout title="Manager dashboard" subtitle="Catering workspace"
      profile={{ name: "Manager", caption: "Package workspace" }} links={links}>
      {children}
    </DashboardLayout>
  );
}
