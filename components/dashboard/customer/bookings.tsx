"use client";

import Link from "next/link";
import { useDashboardData } from "@/lib/use-dashboard-data";
import type { CustomerBooking } from "@/types/dashboard/customer";
import { BookingList, DashboardHeading, DataState } from "@/components/dashboard/customer/ui";

type BookingListResponse = { items: CustomerBooking[] };

export function CustomerBookings() {
  const bookings = useDashboardData<BookingListResponse>("/api/customer/bookings");
  return (
    <>
      <DashboardHeading title="My bookings" description="Review your catering requests and event status." />
      <DataState {...bookings} retry={bookings.reload}>
        <BookingList bookings={bookings.data?.items || []} />
      </DataState>
      <Link href="/packages" className="ui-button ui-button--secondary mt-5">Explore packages</Link>
    </>
  );
}
