import { CustomerBookingDetails } from "@/components/customer-dashboard-pages";

export default async function BookingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerBookingDetails key={id} id={id} />;
}
