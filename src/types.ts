/**
 * Types and Interfaces for SaaS Product Dashboard
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Member';
  avatar: string; // url or keyword
  bio?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string; // choice of preset keys
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  action: string;
  timestamp: string;
  type: 'auth' | 'product' | 'profile';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  read: boolean;
  timestamp: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  date: string;
  trackerCode: string;
  shippingAddress: string;
}

export type ViewType = 
  | 'landing' 
  | 'login' 
  | 'register' 
  | 'dashboard' 
  | 'products' 
  | 'profile' 
  | 'team'
  | 'shop'
  | 'product-detail'
  | 'cart'
  | 'wishlist'
  | 'checkout'
  | 'orders'
  | 'analytics'
  | 'settings'
  | 'contact'
  | 'faq'
  | 'blog';

