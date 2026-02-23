export type Status = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  passportNumber?: string;
  notes?: string;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  duration: string; // e.g., "5 Days"
  destinations: string[];
  image: string;
  description: string;
}

export interface Booking {
  id: string;
  clientId: string;
  clientName: string;
  packageId: string;
  packageName: string;
  startDate: string;
  status: Status;
  totalAmount: number;
  paidAmount: number;
}

export interface Vehicle {
  id: string;
  registrationNumber: string;
  model: string;
  capacity: number;
  status: 'Available' | 'On Safari' | 'Maintenance';
}

export interface Guide {
  id: string;
  name: string;
  languages: string[];
  experience: string;
  status: 'Available' | 'On Safari';
}

export interface DashboardStats {
  totalBookings: number;
  totalRevenue: number;
  activeTrips: number;
  pendingInquiries: number;
}
