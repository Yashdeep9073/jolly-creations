export type UserRole = 'CUSTOMER' | 'ADMIN' | 'STAFF' | 'SECURITY';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
}

export interface Item {
  id: string;
  name: string;
  category: 'VENUE' | 'EQUIPMENT' | 'SERVICE' | 'PACKAGE';
  description: string;
  price: number;
  image: string;
  capacity?: number; // For venues
  stock?: number; // For equipment
  features?: string[];
  location?: string;
}

export interface CartItem extends Item {
  quantity: number;
  startDate: string;
  endDate: string;
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  items: CartItem[];
  totalAmount: number;
  status: BookingStatus;
  dateCreated: string;
  eventDate: string;
  deliveryAddress?: string;
  isDelivery: boolean;
  paymentMethod: 'CARD' | 'MOBILE_MONEY' | 'CASH' | 'TRANSFER';
  paymentStatus: 'PAID' | 'UNPAID' | 'PARTIAL';
  notes?: string;
  securityRequired?: boolean;
}

export interface AnalyticsData {
  name: string;
  value: number;
}