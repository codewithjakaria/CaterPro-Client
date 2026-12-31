import type { ReactNode } from 'react';
import DashboardLayout from '@/components/dashboard/shared/layout';

const links = [
  { label: 'Overview', href: '/dashboard/admin', icon: 'overview' as const },
  {
    label: 'Customers & managers',
    href: '/dashboard/admin/people',
    icon: 'people' as const,
  },
  {
    label: 'Categories',
    href: '/dashboard/admin/categories',
    icon: 'packages' as const,
  },
  {
    label: 'All packages',
    href: '/dashboard/admin/packages',
    icon: 'packages' as const,
  },
  {
    label: 'All bookings',
    href: '/dashboard/admin/bookings',
    icon: 'bookings' as const,
  },
  {
    label: 'Transactions',
    href: '/dashboard/admin/transactions',
    icon: 'analytics' as const,
  },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      title="Admin dashboard"
      subtitle="Platform workspace"
      allowedRole="admin"
      roleBadge="Admin"
      profile={{ name: 'Admin', caption: 'Platform workspace' }}
      links={links}
    >
      {children}
    </DashboardLayout>
  );
}
