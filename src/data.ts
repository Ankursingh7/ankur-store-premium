/**
 * Default initial mock data for SaaS Product Dashboard
 */
import { Product, User, ActivityLog, Notification } from './types';

export const DIRECTORY_PRESETS = [
  { key: 'tech-gear', name: 'Premium Tech Gear', url: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=400&auto=format&fit=crop&q=60' },
  { key: 'saas-api', name: 'Cloud Integration API', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=60' },
  { key: 'workspace', name: 'Workspace Setups', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60' },
  { key: 'ai-model', name: 'Machine Learning Agent', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=60' },
  { key: 'analytics', name: 'Analytics Platform', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop&q=60' }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Vortex Cloud Engine',
    price: 149.99,
    description: 'Ultra-low latency microservice coordinator with autoscaling clusters and robust endpoint telemetry tools.',
    category: 'Cloud Services',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=60',
    stock: 45,
    status: 'In Stock',
    createdAt: '2026-05-20T14:30:00Z'
  },
  {
    id: 'prod-2',
    name: 'Aether Audio Synthesizer',
    price: 89.00,
    description: 'Virtual MIDI instrument controller supporting deep structural envelopes and spatial soundscapes.',
    category: 'Software',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60',
    stock: 8,
    status: 'Low Stock',
    createdAt: '2026-05-22T09:15:00Z'
  },
  {
    id: 'prod-3',
    name: 'Neural Grid Optimizer',
    price: 299.50,
    description: 'GPU-accelerated optimization toolkit designed to slim model matrices and speed up evaluation cycles.',
    category: 'AI Tooling',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=60',
    stock: 120,
    status: 'In Stock',
    createdAt: '2026-05-24T18:45:00Z'
  },
  {
    id: 'prod-4',
    name: 'Spectrum Metrics Hub',
    price: 59.00,
    description: 'Intuitive single-pane analytics tool reporting system health, bounce ratios, and conversion paths in real-time.',
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop&q=60',
    stock: 0,
    status: 'Out of Stock',
    createdAt: '2026-05-25T11:00:00Z'
  },
  {
    id: 'prod-5',
    name: 'Cyberpunk Keycap Set',
    price: 125.00,
    description: 'Exclusive double-shot PBT custom keycaps featuring neon glowing highlights and premium modern legends.',
    category: 'Hardware',
    image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=400&auto=format&fit=crop&q=60',
    stock: 12,
    status: 'In Stock',
    createdAt: '2026-05-26T22:15:00Z'
  }
];

export const INITIAL_USER: User = {
  id: 'usr-1',
  name: 'Ankur Singh',
  email: 'admin@saas.com',
  role: 'Admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  bio: 'Lead Full-Stack Architect & Product Strategist. Empowering developers with custom software engines and immersive telemetry consoles.',
  createdAt: '2026-01-10T10:00:00Z'
};

export const INITIAL_ACTIVITIES: ActivityLog[] = [
  {
    id: 'act-1',
    userId: 'usr-1',
    userName: 'Ankur Singh',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    action: 'Logged into the administrator panel successfully.',
    timestamp: '2026-05-28T09:45:00Z',
    type: 'auth'
  },
  {
    id: 'act-2',
    userId: 'usr-1',
    userName: 'Ankur Singh',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    action: 'Updated details for product "Aether Audio Synthesizer".',
    timestamp: '2026-05-28T08:12:00Z',
    type: 'product'
  },
  {
    id: 'act-3',
    userId: 'usr-admin',
    userName: 'System Bot',
    userAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    action: 'Alerted stock drop: "Aether Audio Synthesizer" entered Low Stock (8 left).',
    timestamp: '2026-05-28T07:00:00Z',
    type: 'product'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    title: 'Out of Stock Alert',
    message: 'Spectrum Metrics Hub is currently sold out and needs replenishment.',
    type: 'warning',
    read: false,
    timestamp: '2026-05-28T09:30:00Z'
  },
  {
    id: 'notif-2',
    title: 'Welcome to SaaS Product Hub',
    message: 'Your SaaS administrative console has loaded successfully. Explore metrics and inventory management tabs.',
    type: 'success',
    read: true,
    timestamp: '2026-05-28T05:00:00Z'
  }
];

// Recharts Graph Initial Data sets
export const SALES_CHART_DATA = [
  { month: 'Jan', revenue: 4500, signups: 120, orders: 45 },
  { month: 'Feb', revenue: 5200, signups: 140, orders: 50 },
  { month: 'Mar', revenue: 6100, signups: 185, orders: 72 },
  { month: 'Apr', revenue: 7800, signups: 210, orders: 95 },
  { month: 'May', revenue: 9400, signups: 320, orders: 142 },
  { month: 'Jun', revenue: 12800, signups: 460, orders: 198 }
];

export const PRODUCT_CATEGORIES = ['All', 'Cloud Services', 'Software', 'AI Tooling', 'Analytics', 'Hardware', 'Other'];
