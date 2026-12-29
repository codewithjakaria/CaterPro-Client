export type ManagerBooking = {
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

// These are the next event steps shown in the dashboard.
export const nextBookingStatuses: Record<string, string[]> = {
  pending: ["confirmed", "rejected"],
  confirmed: ["preparation"],
  preparation: ["in_progress"],
  in_progress: ["completed"],
};

export const eventStages = ["confirmed", "preparation", "in_progress", "completed"];
