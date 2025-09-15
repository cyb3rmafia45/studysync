export type Seat = {
  id: string;
  label: string;
  isAvailable: boolean;
  features: ('window' | 'power' | 'quiet' | 'table')[];
};

export type LibrarySection = {
  name: string;
  occupancy: number; // percentage
  totalSeats: number;
  availableSeats: number;
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type SeatBooking = {
  id: string;
  seatId: string;
  seatLabel: string;
  date: string;
  startTime: string;
  endTime: string;
};

export type ResourceBooking = {
  id: string;
  resourceId: string;
  resourceTitle: string;
  pickupDate: string;
  returnDate: string;
};
