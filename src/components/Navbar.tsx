import { useState } from 'react';
import { Bell, Menu, User, Sparkles, Check, Trash2, Shield, Settings, HelpCircle, LogOut, Sun, Moon } from 'lucide-react';
import { User as UserType, Notification, ViewType } from '../types';

interface NavbarProps {
  currentUser: UserType | null;
  notifications: Notification[];
  onMarkNotificationRead: (id: string) => void;
  onClearNotifications: () => void;
  onNavigate: (view: ViewType) => void;
  onLogout: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({
  currentUser,
  notifications,
  onMarkNotificationRead,
  onClearNotifications,
  onNavigate,
  onLogout,
  setMobileSidebarOpen,
  theme,
  onToggleTheme
}: NavbarProps) {
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 px-6 flex items-center justify-between">
      {/* Left side: Menu toggle on mobile, Title on Desktop */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Open Sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
            Dashboard
            <span className="hidden sm:inline-flex items-center gap-1 bg-gradient-to-r from-sky-500/10 to-indigo-500/10 dark:from-sky-500/20 dark:to-indigo-500/20 px-2 py-0.5 rounded-md text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
              <Sparkles className="h-3 w-3" /> Live Telemetry
            </span>
          </h1>
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* Dark/Light Mode Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl border border-slate-100 dark:border-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all cursor-pointer"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5 text-indigo-500" />}
        </button>

        {/* Notifications Trigger */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifDropdownOpen(!notifDropdownOpen);
              setProfileDropdownOpen(false);
            }}
            className={`p-2 rounded-xl border text-slate-600 dark:text-slate-300 transition-all cursor-pointer relative
              ${notifDropdownOpen 
                ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-900 text-indigo-600' 
                : 'border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }
            `}
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-xl z-50 overflow-hidden animate-fade-in">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800/40 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">System Alerts</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={() => {
                      onClearNotifications();
                      setNotifDropdownOpen(false);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer"
                    title="Clear All"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/40">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm">
                    <p>All clean! No warnings or logs found.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-3.5 transition-colors flex items-start justify-between gap-3
                        ${notif.read ? 'bg-transparent' : 'bg-indigo-50/20 dark:bg-indigo-950/10'}
                      `}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`block h-2 w-2 rounded-full shrink-0
                            ${notif.type === 'warning' ? 'bg-amber-500' : notif.type === 'success' ? 'bg-emerald-500' : 'bg-indigo-500'}
                          `} />
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{notif.title}</h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium leading-relaxed">{notif.message}</p>
                        <span className="text-[9.5px] font-mono font-medium text-slate-400 block mt-1.5">{notif.timestamp.substring(11, 16)} UTC</span>
                      </div>
                      
                      {!notif.read && (
                        <button
                          onClick={() => onMarkNotificationRead(notif.id)}
                          className="p-1 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:hover:bg-indigo-950 rounded-md text-indigo-600 dark:text-indigo-400 transition-colors shrink-0 cursor-pointer"
                          title="Mark Read"
                        >
                          <Check className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown Trigger */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileDropdownOpen(!profileDropdownOpen);
              setNotifDropdownOpen(false);
            }}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors border border-transparent hover:border-slate-150 dark:hover:border-slate-800 cursor-pointer"
          >
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
              alt={currentUser?.name || 'Active Admin'}
              className="h-8.5 w-8.5 rounded-xl object-cover ring-2 ring-indigo-50 dark:ring-indigo-950"
            />
            <span className="hidden md:inline text-xs font-semibold text-slate-700 dark:text-slate-300">
              {currentUser?.name || 'Admin'}
            </span>
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-xl z-50 overflow-hidden animate-fade-in font-sans">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800/40 bg-slate-50/30">
                <p className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest leading-none mb-1">Signed in as</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser?.name}</p>
                <p className="text-xs text-slate-400 truncate mt-0.5">{currentUser?.email}</p>
              </div>

              <div className="p-1.5 space-y-0.5">
                <button
                  onClick={() => {
                    onNavigate('profile');
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-left transition-colors cursor-pointer"
                >
                  <Settings className="h-4 w-4 text-slate-400" />
                  <span>Configure Profile</span>
                </button>
                <button
                  onClick={() => {
                    onNavigate('team');
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-left transition-colors cursor-pointer"
                >
                  <Shield className="h-4 w-4 text-slate-400" />
                  <span>Access Team Panel</span>
                </button>
              </div>

              <div className="p-1.5 border-t border-slate-100 dark:border-slate-800/40">
                <button
                  onClick={() => {
                    onLogout();
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg text-left transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout Session</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
