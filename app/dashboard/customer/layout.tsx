import type { ReactNode } from "react";
import CustomerDashboardShell from "@/components/dashboard/customer/shell";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <CustomerDashboardShell>{children}</CustomerDashboardShell>;
}
