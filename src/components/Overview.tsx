import { useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  CartesianGrid 
} from 'recharts';
import { 
  TrendingUp, 
  Package, 
  AlertTriangle, 
  Users, 
  DollarSign, 
  Sparkles, 
  ArrowRight,
  Plus, 
  Archive, 
  History,
  CornerDownRight,
  Info
} from 'lucide-react';
import { Product, ActivityLog, User, ViewType } from '../types';
import { SALES_CHART_DATA } from '../data';

interface OverviewProps {
  products: Product[];
  activities: ActivityLog[];
  currentUser: User | null;
  onNavigate: (view: ViewType) => void;
  onOpenAddProductModal: () => void;
}

export default function Overview({ 
  products, 
  activities, 
  currentUser, 
  onNavigate,
  onOpenAddProductModal 
}: OverviewProps) {
  
  // Calculate dynamic dashboard stats based on state
  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.status === 'Low Stock').length;
  const outOfStockProducts = products.filter(p => p.status === 'Out of Stock').length;
  
  // Simulated Revenue index calculated from product values
  const totalValue = products.reduce((acc, p) => acc + (p.price * (p.stock || 1)), 0);
  const formattedRevenueValue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(totalValue * 1.8 + 4820); // mock expansion scale plus constant starting base

  const cardStats = [
    {
      title: 'Current Run Inventory Value',
      value: formattedRevenueValue,
      desc: 'Based on total stock multiplier',
      trend: '+14.6% growth',
      icon: <DollarSign className="h-5 w-5 text-emerald-500" />,
      bg: 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-100/30 dark:border-emerald-900/10',
      textTrendColor: 'text-emerald-600 dark:text-emerald-400'
    },
    {
      title: 'Active Master Products',
      value: totalProducts.toString(),
      desc: 'SaaS listing inventory',
      trend: 'Fully Managed',
      icon: <Package className="h-5 w-5 text-purple-500" />,
      bg: 'bg-purple-50/40 dark:bg-purple-950/20 border-purple-100/30 dark:border-purple-900/10',
      textTrendColor: 'text-purple-600 dark:text-purple-400'
    },
    {
      title: 'Re-stock Warning Items',
      value: (lowStockProducts + outOfStockProducts).toString(),
      desc: `${outOfStockProducts} absolute sold-outs`,
      trend: (lowStockProducts + outOfStockProducts) > 0 ? 'Requires attention soon' : 'All secure',
      icon: <AlertTriangle className="h-5 w-5 text-amber-500" />,
      bg: (lowStockProducts + outOfStockProducts) > 0 
        ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-150/40 dark:border-amber-900/10' 
        : 'bg-emerald-50/30 dark:bg-emerald-950/10 border-emerald-100/20',
      textTrendColor: (lowStockProducts + outOfStockProducts) > 0 ? 'text-amber-600 dark:text-amber-400 font-bold' : 'text-slate-400'
    },
    {
      title: 'Integrated Client Nodes',
      value: '29 Active',
      desc: '12 sandbox environments',
      trend: '+4 online today',
      icon: <Users className="h-5 w-5 text-[#ff8800]" />,
      bg: 'bg-orange-50/40 dark:bg-orange-950/15 border-orange-100/30 dark:border-orange-900/10',
      textTrendColor: 'text-orange-600 dark:text-orange-450'
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-slate-900 to-purple-950 rounded-3xl p-6 sm:p-8 text-white overflow-hidden shadow-xl border border-purple-950/40">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent animate-pulse pointer-events-none" />
        <div className="absolute top-[-30px] right-[-30px] w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1 bg-purple-500/20 text-purple-350 border border-purple-500/30 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase font-bold mb-3.5">
            Admin HUD active
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back to command console, {currentUser?.name || 'Administrator'}!
          </h2>
          <p className="text-xs sm:text-sm text-purple-200/80 mt-2.5 leading-relaxed max-w-lg">
            Authorize new stock values, adjust categories, and examine live sales volumes. All local systems report as configured.
          </p>
        </div>
      </div>

      {/* KPI Stats Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {cardStats.map((stat, index) => (
          <div 
            key={index} 
            className={`p-5 rounded-2.5xl border bg-white dark:bg-slate-900 shadow-xs flex flex-col justify-between hover:scale-[1.01] transition-all ${stat.bg}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-tight block uppercase">{stat.title}</span>
              <div className="h-9 w-9 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/60 flex items-center justify-center shadow-xs shrink-0">
                {stat.icon}
              </div>
            </div>
            <div className="mt-4">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white block tracking-tight font-sans">
                {stat.value}
              </span>
              <div className="flex items-center gap-1.5 mt-2">
                <span className={`text-[11px] font-semibold leading-none ${stat.textTrendColor}`}>{stat.trend}</span>
                <span className="text-[10px] text-slate-400 font-medium block">{stat.desc}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Core Graphical Charts grid using Recharts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Areas */}
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-930 dark:text-white">Financial Revenue Pipeline</h3>
              <p className="text-xs text-slate-400 mt-0.5">SaaS income growth metrics in sandbox scale</p>
            </div>
            <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold rounded-full">
              <TrendingUp className="h-3.5 w-3.5" /> +18.4%
            </span>
          </div>
          
          <div className="h-64 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" className="hidden dark:block" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    borderColor: '#334155', 
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ color: '#818cf8' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Signup Signups Bars */}
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-935 dark:text-white">Active Account Cohorts</h3>
              <p className="text-xs text-slate-400 mt-0.5">Simulated portal user integrations monthly</p>
            </div>
            <span className="flex items-center gap-1 bg-orange-50 dark:bg-orange-950/40 text-[#ff8800] px-2.5 py-1 rounded-full text-[11px] font-bold">
              <Sparkles className="h-3.5 w-3.5" /> 1.2K Total
            </span>
          </div>

          <div className="h-64 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SALES_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" className="hidden dark:block" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    borderColor: '#334155', 
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}
                  itemStyle={{ color: '#ff8800' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="signups" name="New Signups" fill="#ff8800" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid: Fast Actions & Recent Activity logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fast Action Board */}
        <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-purple-500" />
              <span>Administrative Actions</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">Direct shortcut gates configured for sandboxes.</p>
            
            <div className="space-y-2.5 mt-5">
              <button
                onClick={onOpenAddProductModal}
                className="w-full text-left flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-850/50 rounded-xl transition-all group shrink-0 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-[#ff8800] flex items-center justify-center font-bold">
                    <Plus className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Add Hot Product</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">Inject into database</span>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-350 group-hover:text-[#ff8800] group-hover:translate-x-0.5 transition-all" />
              </button>

              <button
                onClick={() => onNavigate('products')}
                className="w-full text-left flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-850/50 rounded-xl transition-all group shrink-0 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                    <Archive className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Catalog Inventory</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">Control pricing & stocks</span>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-350 group-hover:text-emerald-555 group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-800/30 text-center">
            <span className="text-[10.5px] font-mono text-slate-400 font-bold block uppercase tracking-wider">
              Ankur Platform Sandbox Environment
            </span>
          </div>
        </div>

        {/* Recent logs tracker */}
        <div className="lg:col-span-2 p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <History className="h-4.5 w-4.5 text-slate-400" />
              <span>Security & Audit Trails</span>
            </h3>
            <span className="text-[10.5px] font-mono font-bold text-[#ff8800] uppercase tracking-widest bg-orange-50 dark:bg-orange-950/30 px-2 py-0.5 rounded-md">Synced</span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/30 flex flex-col">
            {activities.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                <p>No logged admin activity records.</p>
              </div>
            ) : (
              activities.slice(0, 4).map((act) => (
                <div key={act.id} className="py-2.5 flex items-start gap-4">
                  <img 
                    src={act.userAvatar} 
                    alt={act.userName} 
                    className="h-8.5 w-8.5 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800/40 shadow-xs shrink-0" 
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-250 truncate">{act.userName}</span>
                      <span className="text-[9px] font-mono font-medium text-slate-400 block tracking-wide uppercase">{act.type}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-405 mt-0.5 font-medium leading-relaxed">{act.action}</p>
                    
                    <div className="flex items-center gap-1.5 mt-1">
                      <CornerDownRight className="h-3 w-3 text-slate-350" />
                      <span className="text-[9.5px] font-mono font-medium text-slate-400 leading-none">{act.timestamp.substring(11, 19)} UTC</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
