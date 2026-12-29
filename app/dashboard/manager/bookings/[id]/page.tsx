import { ManagerBookingDetails } from "@/components/dashboard/manager/booking-details";

export default async function ManagerBookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ManagerBookingDetails key={id} id={id} />;
}
