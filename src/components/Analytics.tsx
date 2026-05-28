import { useState } from 'react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShoppingBag, 
  Activity, 
  Calendar, 
  ArrowUpRight, 
  Award,
  Zap
} from 'lucide-react';
import { SALES_CHART_DATA } from '../data';

export default function Analytics() {
  
  const [timeRange, setTimeRange] = useState<'30' | '90' | 'all'>('all');
  
  // Quick stats
  const statMetrics = [
    { name: 'Node Sales Revenue', value: '$92,450.00', icon: DollarSign, trend: '+14.2%', description: 'Net earnings from secure escrow routes' },
    { name: 'Active Subscribes', value: '4,520 users', icon: Users, trend: '+22.5%', description: 'Identified telemetry profiles' },
    { name: 'Dispatched Shipments', value: '840 nodes', icon: ShoppingBag, trend: '+8.1%', description: 'SaaS containers shipped out successfully' },
    { name: 'Telemetry Activity ratio', value: '99.98%', icon: Activity, trend: 'Optimal', description: 'Cortex server uptime registers' }
  ];

  return (
    <div id="analytics-overview-panel" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Title Banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-2xl backdrop-blur-xl">
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-[#7b2ff7]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-32 h-32 bg-[#ff8800]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest text-[#ff8800] bg-[#ff8800]/10 uppercase">TELEMETRY ANALYTICS SUITE</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <h1 className="text-3xl font-extrabold font-montserrat tracking-tight text-white leading-tight">
              Ankur Intelligence Core
            </h1>
            <p className="text-xs text-gray-400 mt-2 font-medium leading-relaxed max-w-lg">
              Observe database queries telemetry logs, dynamic user signup graphs, and global transaction metrics.
            </p>
          </div>
          
          <div className="flex bg-slate-900 p-1 border border-white/10 rounded-xl max-w-fit shrink-0 self-start sm:self-center">
            {['30', '90', 'all'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  timeRange === range 
                    ? 'bg-[#7b2ff7] text-white shadow' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {range === 'all' ? 'All Time' : `${range} Days`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid boxes: Stats numbers counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statMetrics.map((stat, idx) => {
          const StatusIcon = stat.icon;
          return (
            <div 
              key={idx}
              className="rounded-2xl p-5 bg-[#0f0f12] border border-white/5 shadow-md flex flex-col justify-between space-y-4 group hover:border-[#7b2ff7]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">{stat.name}</span>
                <div className="h-8 w-8 rounded-lg bg-white/[0.03] flex items-center justify-center text-[#ff8800] group-hover:text-[#7b2ff7] transition-all">
                  <StatusIcon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-xl md:text-2xl font-extrabold font-montserrat text-white tracking-tight">{stat.value}</h3>
                <div className="flex items-center gap-1.5 pt-1">
                  <span className={`text-[10px] font-mono leading-none font-bold ${
                    stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-[#ff8800]'
                  }`}>
                    {stat.trend}
                  </span>
                  <span className="text-[9.5px] text-gray-500 font-medium">{stat.description}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core revenue AreaChart block */}
        <div className="lg:col-span-2 rounded-2xl p-5 bg-[#0f0f12] border border-white/5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#ff8800]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-montserrat">Revenue Growth Curve</h3>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">Live Sync: 100% Secure</span>
          </div>

          <div className="h-64 sm:h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7b2ff7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#7b2ff7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f0f12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#aaa', fontWeight: 'bold' }}
                />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#7b2ff7" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* signups BarChart block */}
        <div className="lg:col-span-1 rounded-2xl p-5 bg-[#0f0f12] border border-white/5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-montserrat">Identified Profiles</h3>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">Registered database scale</span>
          </div>

          <div className="h-64 sm:h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SALES_CHART_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="signups" name="Signups" fill="#ff8800" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Auxiliary telemetry reports footer */}
      <div className="rounded-2xl p-6 bg-gradient-to-tr from-[#121217] to-[#0c0c0e] border border-white/5 space-y-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex gap-4 items-center">
          <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Zap className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs text-white font-bold">Optimization Protocol Active</h4>
            <p className="text-[11px] text-gray-400">Dynamic system registers have optimized query responses of product catalog logs by under 4ms.</p>
          </div>
        </div>
        <button
          onClick={() => alert('Diagnostic complete: Core indices are in optimal state.')}
          className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold border border-white/10 shrink-0 cursor-pointer text-center"
        >
          Check Core Diagnostics
        </button>
      </div>

    </div>
  );
}
