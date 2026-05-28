import { Router, Response } from 'express';
import { dbStore } from './db';
import { authenticateToken, AuthenticatedRequest } from './auth';
import { Product, ActivityLog, Notification } from '../src/types';

const router = Router();

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS ENDPOINTS
// ─────────────────────────────────────────────────────────────────────────────

// GET /api/products (read all with search, filter, sorting, and pagination)
router.get('/', (req: AuthenticatedRequest, res: Response): void => {
  try {
    let products = dbStore.getProducts();

    // 1. Search Query Match
    const search = req.query.search as string;
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // 2. Category Filter Match
    const category = req.query.category as string;
    if (category && category !== 'All') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // 3. Sorting Engine
    const sortBy = req.query.sortBy as string; // 'price-asc', 'price-desc', 'name', 'createdAt'
    if (sortBy) {
      if (sortBy === 'price-asc') {
        products.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        products.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'name') {
        products.sort((a, b) => a.name.localeCompare(b.name));
      } else {
        products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    } else {
      // Default: chronological (newest first)
      products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    // 4. Pagination
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const paginatedProducts = products.slice(startIndex, endIndex);

    res.status(200).json({
      success: true,
      data: paginatedProducts,
      pagination: {
        totalItems: products.length,
        totalPages: Math.ceil(products.length / limit),
        currentPage: page,
        limit
      }
    });

  } catch (err: any) {
    console.error('Fetching products failing:', err);
    res.status(500).json({ error: 'Database reading processing error.' });
  }
});

// GET /api/products/:id
router.get('/:id', (req: AuthenticatedRequest, res: Response): void => {
  try {
    const products = dbStore.getProducts();
    const product = products.find(p => p.id === req.params.id);

    if (!product) {
      res.status(404).json({ error: 'Requested item portfolio does not exist.' });
      return;
    }

    res.status(200).json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching unique item profile.' });
  }
});

// POST /api/products (Create Product)
router.post('/', authenticateToken, (req: AuthenticatedRequest, res: Response): void => {
  try {
    const { name, price, description, category, image, stock } = req.body;

    if (!name || price === undefined || stock === undefined || !category) {
      res.status(400).json({ error: 'Name, Category, Price, and Stock amount parameters are mandatory.' });
      return;
    }

    // Determine status
    let activeStatus: 'In Stock' | 'Low Stock' | 'Out of Stock' = 'In Stock';
    const qty = Number(stock);
    if (qty === 0) {
      activeStatus = 'Out of Stock';
    } else if (qty <= 10) {
      activeStatus = 'Low Stock';
    }

    const priceVal = Number(price);

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name,
      price: isNaN(priceVal) ? 0 : priceVal,
      description: description || 'No description provided.',
      category,
      image: image || 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=400&auto=format&fit=crop&q=60',
      stock: isNaN(qty) ? 0 : qty,
      status: activeStatus,
      createdAt: new Date().toISOString()
    };

    const products = dbStore.getProducts();
    products.unshift(newProduct);
    dbStore.saveProducts(products);

    // Dynamic System telemetry logs insertion
    const activities = dbStore.getActivities();
    const userDisplayName = req.headers['x-user-name'] as string || 'Admin';
    const userAvatarUrl = req.headers['x-user-avatar'] as string || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80';

    activities.unshift({
      id: `act-${Date.now()}`,
      userId: req.user?.id || 'system',
      userName: userDisplayName,
      userAvatar: userAvatarUrl,
      action: `Created and cataloged product asset "${name}" priced at $${newProduct.price.toFixed(2)}.`,
      timestamp: new Date().toISOString(),
      type: 'product'
    });
    dbStore.saveActivities(activities);

    // Stock level warning trigger notifications
    const notifications = dbStore.getNotifications();
    if (qty === 0) {
      notifications.unshift({
        id: `notif-${Date.now()}`,
        title: 'Critical Out of Stock warning',
        message: `"${name}" was created with 0 units inside active warehouses.`,
        type: 'warning',
        read: false,
        timestamp: new Date().toISOString()
      });
    } else if (qty <= 10) {
      notifications.unshift({
        id: `notif-${Date.now()}`,
        title: 'Low Stock level warning',
        message: `Inventory alert: "${name}" has only ${qty} pieces available.`,
        type: 'info',
        read: false,
        timestamp: new Date().toISOString()
      });
    } else {
      notifications.unshift({
        id: `notif-${Date.now()}`,
        title: 'New Product Registered',
        message: `Catalog asset "${name}" cataloged inside ${category}.`,
        type: 'success',
        read: false,
        timestamp: new Date().toISOString()
      });
    }
    dbStore.saveNotifications(notifications);

    res.status(201).json({ success: true, data: newProduct });

  } catch (err: any) {
    console.error('Adding product failing:', err);
    res.status(500).json({ error: 'Critical error creating warehouse asset.' });
  }
});

// PUT /api/products/:id (Update Product)
router.put('/:id', authenticateToken, (req: AuthenticatedRequest, res: Response): void => {
  try {
    const products = dbStore.getProducts();
    const pIndex = products.findIndex(p => p.id === req.params.id);

    if (pIndex === -1) {
      res.status(404).json({ error: 'Product profile does not exist.' });
      return;
    }

    const { name, price, description, category, image, stock } = req.body;

    const currentProduct = products[pIndex];
    if (name) currentProduct.name = name;
    if (price !== undefined) currentProduct.price = Number(price);
    if (description !== undefined) currentProduct.description = description;
    if (category) currentProduct.category = category;
    if (image) currentProduct.image = image;
    
    if (stock !== undefined) {
      const qty = Number(stock);
      currentProduct.stock = qty;

      let activeStatus: 'In Stock' | 'Low Stock' | 'Out of Stock' = 'In Stock';
      if (qty === 0) {
        activeStatus = 'Out of Stock';
      } else if (qty <= 10) {
        activeStatus = 'Low Stock';
      }
      currentProduct.status = activeStatus;
    }

    products[pIndex] = currentProduct;
    dbStore.saveProducts(products);

    // Logging & Warning Alert injection
    const userDisplayName = req.headers['x-user-name'] as string || 'Admin';
    const userAvatarUrl = req.headers['x-user-avatar'] as string || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80';

    const activities = dbStore.getActivities();
    activities.unshift({
      id: `act-${Date.now()}`,
      userId: req.user?.id || 'system',
      userName: userDisplayName,
      userAvatar: userAvatarUrl,
      action: `Modified information, stocks, and details of product "${currentProduct.name}".`,
      timestamp: new Date().toISOString(),
      type: 'product'
    });
    dbStore.saveActivities(activities);

    if (currentProduct.stock === 0) {
      const notifications = dbStore.getNotifications();
      notifications.unshift({
        id: `notif-${Date.now()}`,
        title: 'Inventory Exhausted',
        message: `"${currentProduct.name}" is now completely out of stock in warehouses.`,
        type: 'warning',
        read: false,
        timestamp: new Date().toISOString()
      });
      dbStore.saveNotifications(notifications);
    }

    res.status(200).json({ success: true, data: currentProduct });

  } catch (err) {
    console.error('Updating product failing:', err);
    res.status(500).json({ error: 'Critical error while attempting asset modification.' });
  }
});

// DELETE /api/products/:id (Delete Product)
router.delete('/:id', authenticateToken, (req: AuthenticatedRequest, res: Response): void => {
  try {
    const products = dbStore.getProducts();
    const targetProduct = products.find(p => p.id === req.params.id);

    if (!targetProduct) {
      res.status(404).json({ error: 'Core asset was already deleted or is missing.' });
      return;
    }

    const updatedList = products.filter(p => p.id !== req.params.id);
    dbStore.saveProducts(updatedList);

    // Logging
    const userDisplayName = req.headers['x-user-name'] as string || 'Admin';
    const userAvatarUrl = req.headers['x-user-avatar'] as string || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80';

    const activities = dbStore.getActivities();
    activities.unshift({
      id: `act-${Date.now()}`,
      userId: req.user?.id || 'system',
      userName: userDisplayName,
      userAvatar: userAvatarUrl,
      action: `Removed product asset "${targetProduct.name}" entirely from catalogue database registries.`,
      timestamp: new Date().toISOString(),
      type: 'product'
    });
    dbStore.saveActivities(activities);

    const notifications = dbStore.getNotifications();
    notifications.unshift({
      id: `notif-${Date.now()}`,
      title: 'Product Catalog Cleared',
      message: `"${targetProduct.name}" has been permanently deleted.`,
      type: 'info',
      read: false,
      timestamp: new Date().toISOString()
    });
    dbStore.saveNotifications(notifications);

    res.status(200).json({ success: true, message: 'Registry item deleted successfully.' });

  } catch (err) {
    console.error('Deleting product failing:', err);
    res.status(500).json({ error: 'Critical error while performing asset clearance.' });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITIES FEED ENDPOINTS
// ─────────────────────────────────────────────────────────────────────────────

router.get('/meta/activities', (req: AuthenticatedRequest, res: Response): void => {
  res.status(200).json(dbStore.getActivities());
});

// ─────────────────────────────────────────────────────────────────────────────
// NOTIFICATIONS API ENDPOINTS
// ─────────────────────────────────────────────────────────────────────────────

router.get('/meta/notifications', (req: AuthenticatedRequest, res: Response): void => {
  res.status(200).json(dbStore.getNotifications());
});

// PUT /api/products/meta/notifications/:id/read
router.put('/meta/notifications/:id/read', (req: AuthenticatedRequest, res: Response): void => {
  const notifs = dbStore.getNotifications();
  const index = notifs.findIndex(n => n.id === req.params.id);
  if (index !== -1) {
    notifs[index].read = true;
    dbStore.saveNotifications(notifs);
  }
  res.status(200).json({ success: true });
});

// DELETE /api/products/meta/notifications
router.delete('/meta/notifications', (req: AuthenticatedRequest, res: Response): void => {
  dbStore.saveNotifications([]);
  res.status(200).json({ success: true });
});

export default router;
