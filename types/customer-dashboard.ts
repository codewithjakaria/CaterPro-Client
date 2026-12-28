export type CustomerBooking = {
  _id: string;
  packageName: string;
  pricePerPerson: number;
  guestCount: number;
  totalAmount: number;
  eventType: string;
  eventDate: string;
  location: string;
  specialInstruction?: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

export type CustomerPayment = {
  _id: string;
  transactionId: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
};

export type CustomerProfile = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  image?: string;
};

export type CustomerSummary = {
  totalBookings: number;
  bookingStatusCounts: { status: string; count: number }[];
  paymentStatusCounts: { status: string; count: number }[];
};

export function displayDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(date);
}

export function displayStatus(value: string) {
  return value.replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase());
}
