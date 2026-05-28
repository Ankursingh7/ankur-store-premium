import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { User, Product, ActivityLog, Notification } from '../src/types';

// Constants
const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ACTIVITIES_FILE = path.join(DATA_DIR, 'activities.json');
const NOTIFICATIONS_FILE = path.join(DATA_DIR, 'notifications.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helpers for reading/writing files
const readJsonFile = <T>(filePath: string, defaultValue: T): T => {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(content) as T;
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return defaultValue;
};

const writeJsonFile = <T>(filePath: string, data: T): void => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing to ${filePath}:`, err);
  }
};

// Initial Data Seeding
const seedDatabase = () => {
  // 1. Seed Users
  if (!fs.existsSync(USERS_FILE)) {
    // Default system user - admin@saas.com / admin123456
    const hashedPassword = bcrypt.hashSync('admin123456', 10);
    const initialUser = {
      id: 'usr-1',
      name: 'Ankur Singh',
      email: 'admin@saas.com',
      password: hashedPassword, // Internal password field
      role: 'Admin' as const,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      bio: 'Lead Full-Stack Architect & Product Strategist. Empowering developers with custom software engines and immersive telemetry consoles.',
      createdAt: new Date().toISOString()
    };
    writeJsonFile(USERS_FILE, [initialUser]);
    console.log('Seed: Created default Admin user (admin@saas.com / admin123456)');
  }

  // 2. Seed Products
  if (!fs.existsSync(PRODUCTS_FILE)) {
    const initialProducts: Product[] = [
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
    writeJsonFile(PRODUCTS_FILE, initialProducts);
    console.log('Seed: Initial products seeded');
  }

  // 3. Seed Activities
  if (!fs.existsSync(ACTIVITIES_FILE)) {
    const initialActivities: ActivityLog[] = [
      {
        id: 'act-1',
        userId: 'usr-1',
        userName: 'Ankur Singh',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        action: 'Inaugural login to the Ankur Store administrator console with master tokens.',
        timestamp: new Date().toISOString(),
        type: 'auth'
      }
    ];
    writeJsonFile(ACTIVITIES_FILE, initialActivities);
  }

  // 4. Seed Notifications
  if (!fs.existsSync(NOTIFICATIONS_FILE)) {
    const initialNotifs: Notification[] = [
      {
        id: 'notif-1',
        title: 'Ankur Store Live Connection',
        message: 'Telemetry cloud linked with persistent storage. Welcome to your web control tower.',
        type: 'success',
        read: false,
        timestamp: new Date().toISOString()
      },
      {
        id: 'notif-2',
        title: 'System Initialized',
        message: 'Default admin configuration parsed. Ready for active telemetry operations.',
        type: 'info',
        read: true,
        timestamp: new Date().toISOString()
      }
    ];
    writeJsonFile(NOTIFICATIONS_FILE, initialNotifs);
  }
};

// Fire seed routine
seedDatabase();

// Export Active Local Database Store
export const dbStore = {
  // Users Core
  getUsers: () => readJsonFile<any[]>(USERS_FILE, []),
  saveUsers: (users: any[]) => writeJsonFile(USERS_FILE, users),
  
  // Products Core
  getProducts: () => readJsonFile<Product[]>(PRODUCTS_FILE, []),
  saveProducts: (products: Product[]) => writeJsonFile(PRODUCTS_FILE, products),

  // Activities Core
  getActivities: () => readJsonFile<ActivityLog[]>(ACTIVITIES_FILE, []),
  saveActivities: (activities: ActivityLog[]) => writeJsonFile(ACTIVITIES_FILE, activities),

  // Notifications Core
  getNotifications: () => readJsonFile<Notification[]>(NOTIFICATIONS_FILE, []),
  saveNotifications: (notifications: Notification[]) => writeJsonFile(NOTIFICATIONS_FILE, notifications),
};
