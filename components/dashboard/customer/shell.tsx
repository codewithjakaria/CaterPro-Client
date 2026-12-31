'use client';

import type { ReactNode } from 'react';
import DashboardLayout, {
  type DashboardLink,
} from '@/components/dashboard/shared/layout';
import { useDashboardData } from '@/lib/use-dashboard-data';
import type { CustomerProfile } from '@/types/dashboard/customer';

const links: DashboardLink[] = [
  { label: 'Overview', href: '/dashboard/customer', icon: 'overview' },
  {
    label: 'My bookings',
    href: '/dashboard/customer/bookings',
    icon: 'bookings',
  },
  {
    label: 'Payment history',
    href: '/dashboard/customer/payments',
    icon: 'analytics',
  },
  { label: 'My profile', href: '/dashboard/customer/profile', icon: 'profile' },
];

export default function CustomerDashboardShell({
  children,
}: {
  children: ReactNode;
}) {
  const { data } = useDashboardData<{ user: CustomerProfile }>(
    '/api/customer/profile',
  );
  return (
    <DashboardLayout
      title="Customer console"
      subtitle="Track upcoming feasts, quotes & settlements"
      allowedRole="customer"
      roleBadge="Customer"
      profile={{
        name: data?.user?.name || 'Customer',
        caption: 'Customer account',
      }}
      links={links}
    >
      {children}
    </DashboardLayout>
  );
}
