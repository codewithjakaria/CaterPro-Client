import type { ReactNode } from "react";
import CustomerDashboardShell from "@/components/customer-dashboard-shell";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <CustomerDashboardShell>{children}</CustomerDashboardShell>;
}
