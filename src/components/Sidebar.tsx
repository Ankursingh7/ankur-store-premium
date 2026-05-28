import { ViewType, User } from '../types';
import { 
  LayoutDashboard, 
  Package, 
  UserCircle, 
  Users, 
  LogOut, 
  ArrowLeft,
  Settings,
  ShieldCheck,
  TrendingUp,
  X,
  ShoppingBag,
  ShoppingCart,
  Heart,
  Truck,
  BookOpen,
  HelpCircle,
  Globe,
  Sliders
} from 'lucide-react';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  currentUser: User | null;
  onLogout: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({ 
  currentView, 
  onNavigate, 
  currentUser, 
  onLogout,
  mobileOpen,
  setMobileOpen
}: SidebarProps) {
  
  // Categorized side navigations
  const consoleItems = [
    { id: 'dashboard' as ViewType, label: 'Overview Metrics', icon: LayoutDashboard },
    { id: 'products' as ViewType, label: 'Products Hub CRUD', icon: Package },
    { id: 'team' as ViewType, label: 'Team Analytics', icon: Users },
  ];

  const marketItems = [
    { id: 'shop' as ViewType, label: 'Shop Marketplace', icon: ShoppingBag },
    { id: 'cart' as ViewType, label: 'Shopping Basket', icon: ShoppingCart },
    { id: 'wishlist' as ViewType, label: 'Saved Vault', icon: Heart },
    { id: 'orders' as ViewType, label: 'Shipment Pipelines', icon: Truck },
    { id: 'analytics' as ViewType, label: 'Intelligence Core', icon: TrendingUp },
  ];

  const supportItems = [
    { id: 'blog' as ViewType, label: 'Aether Chronicles', icon: BookOpen },
    { id: 'faq' as ViewType, label: 'Support Accord', icon: HelpCircle },
    { id: 'contact' as ViewType, label: 'Contact Gateway', icon: Globe },
    { id: 'settings' as ViewType, label: 'Aesthetics Settings', icon: Settings },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 bg-[#0c0c0f] border-r border-white/5 w-64 z-40
        transform lg:transform-none transition-transform duration-305 ease-in-out
        flex flex-col justify-between overflow-y-auto
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header Section */}
        <div>
          <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] flex items-center justify-center text-white shadow-md font-bold text-lg">
                A
                <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              </div>
              <div>
                <span className="font-sans font-bold text-white text-sm tracking-tight leading-none block font-montserrat">Ankur Store</span>
                <span className="text-[9.5px] font-mono font-medium text-gray-500 block tracking-wider uppercase mt-1">Aether OS</span>
              </div>
            </div>

            {/* Close button for mobile */}
            <button 
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:bg-white/5"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick Back to Guest View */}
          <div className="p-4 border-b border-white/5">
            <button 
              onClick={() => { onNavigate('landing'); setMobileOpen(false); }}
              className="w-full flex items-center gap-2 px-3.5 py-2.5 text-[11px] font-bold text-[#ff8800] hover:text-[#ff8800]/75 bg-[#ff8800]/5 rounded-xl border border-[#ff8800]/10 hover:border-[#ff8800]/25 transition-all cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Exit Console Gateway</span>
            </button>
          </div>

          {/* Navigation Links Grouping */}
          <div className="p-4 space-y-5">
            
            {/* Group 1: Core Console */}
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-gray-500 font-mono font-bold pl-3 block">Dashboard Core</span>
              <nav className="space-y-1">
                {consoleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileOpen(false);
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all group cursor-pointer
                        ${isActive 
                          ? 'bg-gradient-to-r from-[#7b2ff7] to-[#7b2ff7]/80 text-white shadow-md' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 shrink-0 p-0.5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                        <span>{item.label}</span>
                      </div>
                    </button>
                  );
                })}
                
                {/* Admin controls view */}
                {currentUser?.role === 'Admin' && (
                  <button
                    onClick={() => {
                      onNavigate('admin');
                      setMobileOpen(false);
                    }}
                    className={`
                      w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all group cursor-pointer
                      ${currentView === 'admin' 
                        ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-md' 
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }
                    `}
                  >
                    <div className="flex items-center gap-2.5">
                      <Sliders className="h-4 w-4 shrink-0 text-orange-500" />
                      <span>Admin Override</span>
                    </div>
                  </button>
                )}
              </nav>
            </div>

            {/* Group 2: E-Commerce store */}
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-gray-500 font-mono font-bold pl-3 block">Ankur Marketplace</span>
              <nav className="space-y-1">
                {marketItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileOpen(false);
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all group cursor-pointer
                        ${isActive 
                          ? 'bg-gradient-to-r from-[#ff8800]/20 to-[#ff8800]/10 border border-[#ff8800]/30 text-white' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#ff8800]' : 'text-gray-500'}`} />
                        <span>{item.label}</span>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Group 3: Information Hub */}
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-gray-500 font-mono font-bold pl-3 block">Knowledge Base</span>
              <nav className="space-y-1">
                {supportItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileOpen(false);
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all group cursor-pointer
                        ${isActive 
                          ? 'bg-gradient-to-r from-[#7b2ff7]/25 to-[#ff8800]/10 border border-[#7b2ff7]/30 text-white' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#ff8800]' : 'text-gray-500'}`} />
                        <span>{item.label}</span>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>

          </div>

        </div>

        {/* Footer Account Section */}
        <div className="p-4 border-t border-white/5 bg-[#08080a]">
          <div className="flex items-center gap-3 mb-4">
            <img 
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'} 
              alt={currentUser?.name || 'User Avatar'} 
              className="h-10 w-10 rounded-xl object-cover ring-2 ring-[#7b2ff7]/10"
            />
            <div className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-white truncate font-montserrat">
                {currentUser?.name || 'Authorized'}
              </span>
              <div className="flex items-center gap-1 mt-0.5">
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
                <span className="block text-[8.5px] font-mono text-gray-500 font-bold uppercase tracking-wider">
                  {currentUser?.role || 'Agent'}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onLogout();
              setMobileOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-rose-500/10 hover:border-rose-500/30 text-rose-450 hover:bg-rose-500/5 text-xs font-extrabold cursor-pointer transition-all"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>
    </>
  );
}
