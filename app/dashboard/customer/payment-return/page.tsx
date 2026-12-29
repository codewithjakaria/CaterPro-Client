import { PaymentReturn } from "@/components/dashboard/customer/payment-return";

export default async function PaymentReturnPage({ searchParams }: {
  searchParams: Promise<{ transactionId?: string | string[] }>;
}) {
  const params = await searchParams;
  const id = typeof params.transactionId === "string" ? params.transactionId : "";
  return <PaymentReturn transactionId={id} />;
}
