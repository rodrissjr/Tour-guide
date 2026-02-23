import { Client, Package, Booking, Vehicle, Guide, DashboardStats } from '../types';

export const mockClients: Client[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', phone: '+1234567890', country: 'USA', passportNumber: 'A12345678', notes: 'Vegetarian' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '+0987654321', country: 'UK', passportNumber: 'B87654321', notes: 'Allergic to nuts' },
  { id: '3', name: 'Carlos Rodriguez', email: 'carlos@example.com', phone: '+34666777888', country: 'Spain', passportNumber: 'C11223344' },
  { id: '4', name: 'Akira Tanaka', email: 'akira@example.com', phone: '+819012345678', country: 'Japan', passportNumber: 'D55667788' },
  { id: '5', name: 'Sarah Connor', email: 'sarah@example.com', phone: '+15551234567', country: 'USA', passportNumber: 'E99887766' },
];

export const mockPackages: Package[] = [
  {
    id: '1',
    name: 'Serengeti Migration Safari',
    price: 2500,
    duration: '5 Days',
    destinations: ['Serengeti', 'Ngorongoro'],
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
    description: 'Witness the Great Migration in the Serengeti plains.',
  },
  {
    id: '2',
    name: 'Kilimanjaro Trek (Machame Route)',
    price: 1800,
    duration: '7 Days',
    destinations: ['Kilimanjaro'],
    image: 'https://images.unsplash.com/photo-1650660463387-73534535d45d?auto=format&fit=crop&q=80&w=800',
    description: 'Conquer the roof of Africa via the scenic Machame route.',
  },
  {
    id: '3',
    name: 'Zanzibar Beach Retreat',
    price: 1200,
    duration: '4 Days',
    destinations: ['Zanzibar', 'Stone Town'],
    image: 'https://images.unsplash.com/photo-1534759846116-5799c33ce22a?auto=format&fit=crop&q=80&w=800',
    description: 'Relax on the pristine white sands of Zanzibar.',
  },
];

export const mockBookings: Booking[] = [
  { id: 'BK-001', clientId: '1', clientName: 'John Doe', packageId: '1', packageName: 'Serengeti Migration Safari', startDate: '2024-03-15', status: 'Confirmed', totalAmount: 2500, paidAmount: 1000 },
  { id: 'BK-002', clientId: '2', clientName: 'Jane Smith', packageId: '2', packageName: 'Kilimanjaro Trek', startDate: '2024-04-10', status: 'Pending', totalAmount: 1800, paidAmount: 0 },
  { id: 'BK-003', clientId: '3', clientName: 'Carlos Rodriguez', packageId: '3', packageName: 'Zanzibar Beach Retreat', startDate: '2024-05-01', status: 'Completed', totalAmount: 1200, paidAmount: 1200 },
  { id: 'BK-004', clientId: '4', clientName: 'Akira Tanaka', packageId: '1', packageName: 'Serengeti Migration Safari', startDate: '2024-06-20', status: 'Confirmed', totalAmount: 5000, paidAmount: 5000 }, // 2 people
  { id: 'BK-005', clientId: '5', clientName: 'Sarah Connor', packageId: '2', packageName: 'Kilimanjaro Trek', startDate: '2024-07-15', status: 'Cancelled', totalAmount: 1800, paidAmount: 0 },
];

export const mockVehicles: Vehicle[] = [
  { id: 'V1', registrationNumber: 'T 123 ABC', model: 'Toyota Land Cruiser', capacity: 7, status: 'Available' },
  { id: 'V2', registrationNumber: 'T 456 DEF', model: 'Land Rover Defender', capacity: 5, status: 'On Safari' },
  { id: 'V3', registrationNumber: 'T 789 GHI', model: 'Toyota Hiace', capacity: 10, status: 'Maintenance' },
];

export const mockGuides: Guide[] = [
  { id: 'G1', name: 'Juma Mkwawa', languages: ['English', 'Swahili', 'French'], experience: '10 Years', status: 'Available' },
  { id: 'G2', name: 'Sarah Johnson', languages: ['English', 'German'], experience: '5 Years', status: 'On Safari' },
  { id: 'G3', name: 'David Kimaro', languages: ['English', 'Swahili', 'Spanish'], experience: '8 Years', status: 'Available' },
];

export const mockStats: DashboardStats = {
  totalBookings: 124,
  totalRevenue: 158000,
  activeTrips: 12,
  pendingInquiries: 5,
};
