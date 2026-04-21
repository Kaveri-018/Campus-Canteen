/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'ADMIN' | 'MANAGER' | 'STUDENT' | 'FACULTY';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  password?: string;
  canteenId?: string; // For managers
  facultyId?: string; // For faculty
  registerNumber?: string; // For students
  department?: string; // For both
}

export interface Canteen {
  id: string;
  name: string;
  location: string;
  image: string;
  managerId?: string;
}

export interface FoodItem {
  id: string;
  canteenId: string;
  name: string;
  price: number;
  category: string;
  availability: boolean;
  stock: number;
  image: string;
}

export type OrderStatus = 'PENDING' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
export type OrderType = 'EAT' | 'PARCEL';
export type PaymentMethod = 'CARD' | 'CASH';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  canteenId: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  type: OrderType;
  paymentMethod: PaymentMethod;
  tokenId?: string; // For parcel orders
  createdAt: string;
}
