import { useState } from 'react';
import { motion } from 'motion/react';
import { Product, User, Order, ActivityLog } from '../types';
import { 
  Users, 
  Package, 
  Truck, 
  Activity, 
  Search, 
  MapPin, 
  Sliders, 
  ShieldAlert, 
  CheckCircle,
  Clock,
  ArrowUpDown
} from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  onAccelerateOrderProgress: (orderId: string) => void;
  activities: ActivityLog[];
  users: User[];
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function AdminPanel({ 
  products, 
  orders, 
  onAccelerateOrderProgress,
  activities,
  users,
  addToast
}: AdminPanelProps) {
  
  const [activeSubTab, setActiveSubTab] = useState<'users' | 'orders' | 'inventory' | 'logs'>('orders');
  const [logSearch, setLogSearch] = useState('');

  // Local user lists
  const localUsersList: User[] = [
    { id: 'u-1', name: 'Ankur Singh', email: 'admin@saas.com', role: 'Admin', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', bio: 'Senior Architect', createdAt: '2026-05-10' },
    { id: 'u-2', name: 'Natasha Malhotra', email: 'natasha@company.com', role: 'Member', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80', bio: 'Support Pilot', createdAt: '2026-05-18' },
    { id: 'u-3', name: 'Vikram Malhotra', email: 'vik@telemetry.io', role: 'Member', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80', bio: 'Client Admin', createdAt: '2026-05-22' }
  ];

  // Filter activities
  const filteredActivities = activities.filter(
    act => act.action.toLowerCase().includes(logSearch.toLowerCase()) || 
           act.userName.toLowerCase().includes(logSearch.toLowerCase())
  );

  return (
    <div id="admin-panel-viewport" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Title Banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl">
        <div className="absolute top-0 right-10 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sliders className="h-4.5 w-4.5 text-purple-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#7b2ff7]">ADMIN CONSOLE</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-montserrat tracking-tight text-white leading-none">
              Control Panel Tower
            </h1>
            <p className="text-xs text-gray-400 mt-1 max-w-lg leading-relaxed">
              Supervise active cargo pipelines, modify user credentials roles, audit active debug logs, and tracking parameters.
            </p>
          </div>

          {/* Quick SubTabs selector inside header */}
          <div className="flex bg-slate-900/90 p-1 border border-white/10 rounded-xl max-w-fit shrink-0 self-start md:self-center">
            {[
              { key: 'orders' as const, label: 'Cargo Pipelines', icon: Truck },
              { key: 'users' as const, label: 'Identity Vault', icon: Users },
              { key: 'inventory' as const, label: 'Stocks check', icon: Package },
              { key: 'logs' as const, label: 'Audit Logs', icon: Activity }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveSubTab(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeSubTab === tab.key 
                      ? 'bg-[#7b2ff7] text-white shadow' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {activeSubTab === 'orders' && (
        // Cargo Dispatch Manager panel
        <div className="rounded-2xl p-6 bg-[#0f0f12] border border-white/5 space-y-6 shadow-xl relative">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h2 className="text-sm font-bold uppercase text-white font-montserrat tracking-wider">Active Shipment Stages Override</h2>
            <span className="text-[10px] font-mono text-gray-400">Total physical pipelines: {orders.length}</span>
          </div>

          {orders.length === 0 ? (
            <div className="text-center p-8 text-gray-500 text-xs font-medium">
              No orders have been placed in this session. Add items to cart and check out!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-gray-400 font-mono">
                    <th className="pb-3 font-semibold">Tracker Code</th>
                    <th className="pb-3 font-semibold">Consignee Terminal</th>
                    <th className="pb-3 font-semibold">Net Total Due</th>
                    <th className="pb-3 font-semibold">Stage Progress</th>
                    <th className="pb-3 font-semibold">Manual Action Override</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-white/[0.02] hover:bg-white/[0.01]">
                      <td className="py-3 font-mono font-bold text-[#ff8800]">{o.trackerCode}</td>
                      <td className="py-3 font-semibold text-gray-300 max-w-xs truncate">{o.shippingAddress}</td>
                      <td className="py-3 font-mono font-bold text-[#ffd700]">${o.total.toFixed(2)}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                          o.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-400' :
                          o.status === 'Processing' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-orange-500/10 text-orange-400'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="py-3">
                        {o.status !== 'Delivered' ? (
                          <button
                            onClick={() => {
                              onAccelerateOrderProgress(o.id);
                              addToast(`Accelerated shipment pipeline: ${o.trackerCode}`, 'success');
                            }}
                            className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all rounded-lg font-bold text-[10px] cursor-pointer"
                          >
                            Push Stage Dispatch
                          </button>
                        ) : (
                          <span className="text-gray-500 font-mono font-bold font-semibold">✓ Stage finalized</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'users' && (
        // Identity profiles list
        <div className="rounded-2xl p-6 bg-[#0f0f12] border border-white/5 space-y-6 shadow-xl relative">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h2 className="text-sm font-bold uppercase text-white font-montserrat tracking-wider">Registered Identity Profiles</h2>
            <span className="text-[10px] font-mono text-gray-400">Database rows: {localUsersList.length}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {localUsersList.map((user) => (
              <div 
                key={user.id} 
                className="bg-white/[0.02] border border-white/5 p-4 rounded-xl flex items-center gap-3.5 hover:border-white/10 transition-all cursor-pointer relative"
              >
                <img src={user.avatar} alt={user.name} className="h-12 w-12 rounded-xl object-cover ring-2 ring-indigo-500/10" />
                <div>
                  <h3 className="text-xs font-bold text-white block">{user.name}</h3>
                  <span className="text-[10px] text-gray-400 font-semibold block">{user.email}</span>
                  <span className="px-1.5 py-0.5 rounded text-[8.5px] font-bold font-mono tracking-wider bg-purple-500/10 text-purple-400 uppercase mt-1 inline-block">
                    {user.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'inventory' && (
        // Inventory checks Status list
        <div className="rounded-2xl p-6 bg-[#0f0f12] border border-white/5 space-y-6 shadow-xl relative">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h2 className="text-sm font-bold uppercase text-white font-montserrat tracking-wider">Inventory Audit Statuses</h2>
            <span className="text-[10px] font-mono text-gray-400">Database columns: {products.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 font-mono">
                  <th className="pb-3 font-semibold">Active Name</th>
                  <th className="pb-3 font-semibold">Category</th>
                  <th className="pb-3 font-semibold">Stock quantity</th>
                  <th className="pb-3 font-semibold">Audited Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-white/[0.02] hover:bg-white/[0.01]">
                    <td className="py-3 font-bold text-white">{p.name}</td>
                    <td className="py-3 font-semibold text-gray-400">{p.category}</td>
                    <td className="py-3 font-mono text-[#ffd700] font-bold">{p.stock} units</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                        p.status === 'In Stock' ? 'bg-emerald-500/10 text-emerald-400' :
                        p.status === 'Low Stock' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'logs' && (
        // Live Activity Logs filtration search panel
        <div className="rounded-2xl p-6 bg-[#0f0f12] border border-white/5 space-y-6 shadow-xl relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
            <div>
              <h2 className="text-sm font-bold uppercase text-white font-montserrat tracking-wider">Telemetry Audit Trail Logs</h2>
              <p className="text-[10px] text-gray-400">Bridges activity tracking datasets row logs</p>
            </div>

            {/* Logs search bar */}
            <div className="relative w-full max-w-xs shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
              <input 
                type="text" 
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                placeholder="Find action logs..."
                className="w-full bg-[#050505] border border-white/10 text-xs pl-9 pr-3 py-2.5 rounded-xl text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredActivities.length === 0 ? (
              <div className="text-center text-gray-500 text-xs font-semibold py-4">No logged records.</div>
            ) : (
              filteredActivities.map((act) => (
                <div key={act.id} className="bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 p-3 rounded-xl flex items-center justify-between text-xs transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img src={act.userAvatar} alt={act.userName} className="h-7 w-7 rounded-lg object-cover shrink-0" />
                    <div>
                      <span className="font-semibold text-gray-300 block leading-tight">{act.action}</span>
                      <span className="text-[9.5px] text-gray-500 font-mono mt-0.5 block">{act.userName} • {act.type.toUpperCase()}</span>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 shrink-0">{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

    </div>
  );
}
