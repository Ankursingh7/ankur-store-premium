import { useState, useEffect } from 'react';
import { ViewType, User, Product, ActivityLog, Notification, CartItem, Order } from './types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_USER, 
  INITIAL_ACTIVITIES, 
  INITIAL_NOTIFICATIONS 
} from './data';

// Import custom written components
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Register from './components/Register';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Overview from './components/Overview';
import ProductsCRUD from './components/ProductsCRUD';
import ProductModal from './components/ProductModal';
import Profile from './components/Profile';
import Team from './components/Team';
import Toast, { ToastMessage } from './components/Toast';
import AIChatbot from './components/AIChatbot';

// Added e-commerce and administrative components
import Shop from './components/Shop';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import ProductDetail from './components/ProductDetail';
import Checkout from './components/Checkout';
import Orders from './components/Orders';
import Analytics from './components/Analytics';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import AdminPanel from './components/AdminPanel';
import Settings from './components/Settings';

export default function App() {
  // --- THEME ENGINE ---
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('ankur_saas_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    return 'light';
  });

  useEffect(() => {
    localStorage.setItem('ankur_saas_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // --- STATE INITIALIZATION ---
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ankur_saas_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentView, setCurrentView] = useState<ViewType>(() => {
    const savedUser = localStorage.getItem('ankur_saas_user');
    return savedUser ? 'dashboard' : 'landing';
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [usersDb, setUsersDb] = useState<User[]>([INITIAL_USER]);

  // --- E-COMMERCE STATES ---
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Load simulated orders once
  useEffect(() => {
    if (products.length > 0) {
      setOrders([
        {
          id: 'ord-101',
          items: [
            { product: products[0] || INITIAL_PRODUCTS[0], quantity: 1, size: 'Solo Sandbox Instance' }
          ],
          total: products[0]?.price || 49.00,
          status: 'Shipped',
          trackerCode: 'TRK-ANKUR-89304',
          date: 'May 22, 2026',
          shippingAddress: 'Central Operations Centre, Bangalore 560001'
        }
      ]);
    } else {
      setOrders([
        {
          id: 'ord-101',
          items: [
            { product: INITIAL_PRODUCTS[0], quantity: 1, size: 'Solo Sandbox Instance' }
          ],
          total: 49.00,
          status: 'Shipped',
          trackerCode: 'TRK-ANKUR-89304',
          date: 'May 22, 2026',
          shippingAddress: 'Central Operations Centre, Bangalore 560001'
        }
      ]);
    }
  }, [products]);

  // E-commerce Actions
  const handleAddToWishlist = (product: Product) => {
    setWishlistProducts((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        addToast(`"${product.name}" is already in your Saved Vault.`, 'info');
        return prev;
      }
      addToast(`Saved "${product.name}" into your Vault collection!`, 'success');
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlistProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast('Removed item from Saved Vault.', 'info');
  };

  const handleAddToCart = (product: Product, size: string = 'Default Node') => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id && item.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx].quantity += 1;
        addToast(`Incremented quantity of "${product.name}" in your Cart.`, 'success');
        return next;
      }
      addToast(`Commissioned "${product.name}" into Shopping Cart!`, 'success');
      return [...prev, { product, quantity: 1, size }];
    });
  };

  const handleUpdateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.product.id === productId && item.size === size) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      });
    });
  };

  const handleRemoveFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.size === size)));
    addToast('Removed item from Shopping Cart.', 'info');
  };

  const handleCheckout = (address: string) => {
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      items: [...cart],
      total: total,
      status: 'Processing',
      trackerCode: `TRK-ANKUR-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }),
      shippingAddress: address
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    addToast(`Order established! Pipeline: ${newOrder.trackerCode}`, 'success');
    setCurrentView('orders');
  };

  const handleAccelerateOrderProgress = (orderId: string) => {
    setOrders((prev) => {
      return prev.map((o) => {
        if (o.id === orderId) {
          let nextStatus: Order['status'] = o.status;
          if (o.status === 'Processing') nextStatus = 'Shipped';
          else if (o.status === 'Shipped') nextStatus = 'Out for Delivery';
          else if (o.status === 'Out for Delivery') nextStatus = 'Delivered';

          return { ...o, status: nextStatus };
        }
        return o;
      });
    });
  };

  // UI Control States
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Custom Toast State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Toast adder helper
  const addToast = (text: string, type: 'success' | 'error' | 'info') => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}`,
      text,
      type
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- FULL STACK METADATA SYNCHRONIZERS ---
  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      if (response.ok) {
        const result = await response.json();
        setProducts(result.data || []);
      }
    } catch (err) {
      console.error('[Telemetry Sync] Error downloading catalog:', err);
    }
  };

  const fetchActivities = async () => {
    try {
      const response = await fetch('/api/products/meta/activities');
      if (response.ok) {
        const result = await response.json();
        setActivities(result || []);
      }
    } catch (err) {
      console.error('[Telemetry Sync] Error downloading logs:', err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/products/meta/notifications');
      if (response.ok) {
        const result = await response.json();
        setNotifications(result || []);
      }
    } catch (err) {
      console.error('[Telemetry Sync] Error downloading alerts:', err);
    }
  };

  // 1. Initial mounting token checker / re-authenticator
  useEffect(() => {
    const verifyInteractiveSession = async () => {
      const token = localStorage.getItem('ankur_saas_token');
      if (token) {
        try {
          const response = await fetch('/api/auth/profile', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (response.ok) {
            const result = await response.json();
            setCurrentUser(result.user);
            localStorage.setItem('ankur_saas_user', JSON.stringify(result.user));
          } else {
            // Session expired or invalidating token
            localStorage.removeItem('ankur_saas_token');
            localStorage.removeItem('ankur_saas_user');
            setCurrentUser(null);
            setCurrentView('landing');
          }
        } catch (err) {
          console.error('[Auth Sync] Connection failed:', err);
        }
      }
    };
    verifyInteractiveSession();
  }, []);

  // 2. Dashboard status data fetch triggers
  useEffect(() => {
    if (currentUser) {
      fetchProducts();
      fetchActivities();
      fetchNotifications();
    }
  }, [currentUser]);

  // --- ACTIONS HANDLERS ---
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ankur_saas_user', JSON.stringify(user));
  };

  const handleRegister = (newUser: User) => {
    setCurrentUser(newUser);
    localStorage.setItem('ankur_saas_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ankur_saas_user');
    localStorage.removeItem('ankur_saas_token');
    setCurrentView('landing');
    addToast('Logged out of active session successfully.', 'info');
  };

  const handleUpdateProfile = async (updatedUser: User) => {
    const token = localStorage.getItem('ankur_saas_token');
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedUser)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to modify profile details.');
      }

      setCurrentUser(result.user);
      localStorage.setItem('ankur_saas_user', JSON.stringify(result.user));
      addToast('Profile parameters modified successfully!', 'success');
      
      // Sync events
      fetchActivities();

    } catch (err: any) {
      addToast(err.message || 'Error occurred while updating user settings.', 'error');
    }
  };

  const handleMarkNotifRead = async (id: string) => {
    const token = localStorage.getItem('ankur_saas_token');
    try {
      await fetch(`/api/products/meta/notifications/${id}/read`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      fetchNotifications();
    } catch (err) {
      console.error('Failed to update alert state:', err);
    }
  };

  const handleClearNotifications = async () => {
    const token = localStorage.getItem('ankur_saas_token');
    try {
      await fetch('/api/products/meta/notifications', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setNotifications([]);
      addToast('Cleared all system notifications.', 'info');
    } catch (err) {
      console.error('Failed to resolve alerts:', err);
    }
  };

  // --- CRUD PRODUCT METRIC ORCHESTRATION ---
  const handleSaveProduct = async (productData: Omit<Product, 'id' | 'createdAt' | 'status'> & { id?: string }) => {
    const token = localStorage.getItem('ankur_saas_token');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (currentUser) {
      headers['x-user-name'] = currentUser.name;
      headers['x-user-avatar'] = currentUser.avatar;
    }

    try {
      let response;
      if (productData.id) {
        // --- UPDATE PRODUCT ---
        response = await fetch(`/api/products/${productData.id}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify(productData)
        });
      } else {
        // --- CREATE PRODUCT ---
        response = await fetch('/api/products', {
          method: 'POST',
          headers,
          body: JSON.stringify(productData)
        });
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to persist change requests.');
      }

      addToast(
        productData.id 
          ? `Modified "${productData.name}" successfully!` 
          : `Created product "${productData.name}"!`, 
        'success'
      );

      // Reload database registries
      fetchProducts();
      fetchActivities();
      fetchNotifications();

    } catch (err: any) {
      addToast(err.message || 'Error executing server command.', 'error');
    } finally {
      setProductModalOpen(false);
      setEditingProduct(null);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const token = localStorage.getItem('ankur_saas_token');
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (currentUser) {
      headers['x-user-name'] = currentUser.name;
      headers['x-user-avatar'] = currentUser.avatar;
    }

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete registry item.');
      }

      addToast('Successfully removed product asset.', 'success');

      // Refresh streams
      fetchProducts();
      fetchActivities();
      fetchNotifications();

    } catch (err: any) {
      addToast(err.message || 'Error occurred while resolving directory item.', 'error');
    }
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setProductModalOpen(true);
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductModalOpen(true);
  };

  // State view routing controller
  const handleNavigate = (view: ViewType) => {
    // Guards: If Guest is logged out, restrict entry to private dashboards
    if (!currentUser && view !== 'landing' && view !== 'login' && view !== 'register') {
      addToast('Permissions denied. Please log in first.', 'error');
      setCurrentView('login');
      return;
    }

    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- RENDER DRIVER ---
  const isDashboardLayout = 
    currentUser && 
    currentView !== 'landing' && 
    currentView !== 'login' && 
    currentView !== 'register';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Dynamic Toast Feedback Overlay */}
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* Floating Interactive AI Telemetry Bot */}
      <AIChatbot />

      {/* Product edit/add modal */}
      <ProductModal
        isOpen={productModalOpen}
        onClose={() => {
          setProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
        editingProduct={editingProduct}
      />

      {isDashboardLayout ? (
        // DASHBORD MAIN CONSOLE VIEWPORTS WITH STRUCTURAL SIDEBAR & NAVIGATION CORES
        <div className="flex min-h-screen">
          
          <Sidebar
            currentView={currentView}
            onNavigate={handleNavigate}
            currentUser={currentUser}
            onLogout={handleLogout}
            mobileOpen={mobileSidebarOpen}
            setMobileOpen={setMobileSidebarOpen}
          />

          {/* Main Context container */}
          <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
            
            <Navbar
              currentUser={currentUser}
              notifications={notifications}
              onMarkNotificationRead={handleMarkNotifRead}
              onClearNotifications={handleClearNotifications}
              onNavigate={handleNavigate}
              onLogout={handleLogout}
              setMobileSidebarOpen={setMobileSidebarOpen}
              theme={theme}
              onToggleTheme={toggleTheme}
            />

            {/* Dynamic context loader */}
            <main className="flex-1 p-6 max-w-7xl w-full mx-auto animate-fade-in">
              {currentView === 'dashboard' && (
                <Overview
                  products={products}
                  activities={activities}
                  currentUser={currentUser}
                  onNavigate={handleNavigate}
                  onOpenAddProductModal={handleOpenAddModal}
                />
              )}

              {currentView === 'products' && (
                <ProductsCRUD
                  products={products}
                  currentUser={currentUser}
                  onOpenAddModal={handleOpenAddModal}
                  onOpenEditModal={handleOpenEditModal}
                  onDeleteProduct={handleDeleteProduct}
                  addToast={addToast}
                />
              )}

              {currentView === 'team' && <Team />}

              {currentView === 'profile' && (
                <Profile
                  currentUser={currentUser}
                  onUpdateProfile={handleUpdateProfile}
                  addToast={addToast}
                />
              )}

              {currentView === 'shop' && (
                <Shop
                  products={products}
                  onAddToCart={(p) => handleAddToCart(p, 'Default Node')}
                  onAddToWishlist={handleAddToWishlist}
                  onNavigate={handleNavigate}
                  wishlistIds={wishlistProducts.map((p) => p.id)}
                  onSelectProduct={(p) => {
                    setSelectedProduct(p);
                    handleNavigate('product-detail');
                  }}
                />
              )}

              {currentView === 'product-detail' && selectedProduct && (
                <ProductDetail
                  product={selectedProduct}
                  products={products}
                  onBack={() => handleNavigate('shop')}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  wishlistIds={wishlistProducts.map((p) => p.id)}
                />
              )}

              {currentView === 'cart' && (
                <Cart
                  cartItems={cart}
                  onUpdateQuantity={handleUpdateCartQty}
                  onRemoveItem={handleRemoveFromCart}
                  onCheckout={handleCheckout}
                />
              )}

              {currentView === 'checkout' && (
                <Checkout />
              )}

              {currentView === 'wishlist' && (
                <Wishlist
                  wishlistProducts={wishlistProducts}
                  onRemoveFromWishlist={handleRemoveFromWishlist}
                  onAddToCart={(p) => handleAddToCart(p, 'Default Node')}
                  onNavigate={handleNavigate}
                />
              )}

              {currentView === 'orders' && (
                <Orders
                  orders={orders}
                  onAccelerateOrderProgress={handleAccelerateOrderProgress}
                />
              )}

              {currentView === 'analytics' && (
                <Analytics />
              )}

              {currentView === 'contact' && (
                <Contact />
              )}

              {currentView === 'faq' && (
                <FAQ />
              )}

              {currentView === 'blog' && (
                <Blog />
              )}

              {currentView === 'admin' && (
                <AdminPanel
                  products={products}
                  orders={orders}
                  onAccelerateOrderProgress={handleAccelerateOrderProgress}
                  activities={activities}
                  users={usersDb}
                  addToast={addToast}
                />
              )}

              {currentView === 'settings' && (
                <Settings />
              )}
            </main>

          </div>

        </div>
      ) : (
        // PUBLIC VIEW GATES (LANDING, LOGIN, REGISTER ACTION CARDS)
        <div className="animate-fade-in">
          {currentView === 'landing' && (
            <LandingPage
              onNavigate={handleNavigate}
              currentUser={currentUser}
              onLogout={handleLogout}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          )}

          {currentView === 'login' && (
            <Login
              onNavigate={handleNavigate}
              onLoginSuccess={handleLogin}
              addToast={addToast}
              usersDatabase={usersDb}
            />
          )}

          {currentView === 'register' && (
            <Register
              onNavigate={handleNavigate}
              onRegisterSuccess={handleRegister}
              addToast={addToast}
              usersDatabase={usersDb}
            />
          )}
        </div>
      )}

    </div>
  );
}
