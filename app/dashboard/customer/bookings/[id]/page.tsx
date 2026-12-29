import { CustomerBookingDetails } from "@/components/dashboard/customer/booking-details";

export default async function BookingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerBookingDetails key={id} id={id} />;
}
