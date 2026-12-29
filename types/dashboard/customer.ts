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
