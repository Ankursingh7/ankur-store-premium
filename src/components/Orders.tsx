import { useState } from 'react';
import { motion } from 'motion/react';
import { Order } from '../types';
import { 
  Package, 
  Truck, 
  MapPin, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Compass, 
  ChevronRight,
  TrendingUp,
  Cpu,
  ChevronDown
} from 'lucide-react';

interface OrdersProps {
  orders: Order[];
  onAccelerateOrderProgress?: (orderId: string) => void;
}

export default function Orders({ orders, onAccelerateOrderProgress }: OrdersProps) {
  
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    orders.length > 0 ? orders[0].id : null
  );

  const activeOrder = orders.find(o => o.id === selectedOrderId);

  // Map progress values
  const getStatusRatio = (status: Order['status']) => {
    switch (status) {
      case 'Processing': return 25;
      case 'Shipped': return 50;
      case 'Out for Delivery': return 75;
      case 'Delivered': return 100;
      default: return 10;
    }
  };

  const statusStages = [
    { name: 'Processing', icon: Clock, label: 'Asset logged' },
    { name: 'Shipped', icon: Compass, label: 'Hub dispatched' },
    { name: 'Out for Delivery', icon: Truck, label: 'Edge courier' },
    { name: 'Delivered', icon: CheckCircle, label: 'Node confirmed' }
  ];

  return (
    <div id="orders-page-viewport" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl">
        <div className="absolute top-0 right-10 w-32 h-32 bg-[#ff8800]/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Truck className="h-4 w-4 text-[#ff8800]" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#ff8800]">Telemetry Shipments</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-montserrat tracking-tight text-white animate-pulse">
              Order Dispatch Pipelines
            </h1>
          </div>
          <span className="text-xs font-mono font-bold bg-[#ff8800]/10 text-[#ff8800] px-3.5 py-1.5 rounded-full border border-[#ff8800]/20">
            {orders.length} Active Pipelines
          </span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/10 p-16 text-center space-y-4 bg-white/[0.01]">
          <div className="h-14 w-14 rounded-2xl bg-[#ff8800]/10 text-[#ff8800] flex items-center justify-center mx-auto">
            <Package className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">No Active Shipments Logged</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
              Place orders directly from the Shopping Cart to register tracking pipelines here in real-time.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left panel: Orders list */}
          <div className="lg:col-span-1 space-y-3.5">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block">Purchase History Log</span>
            
            <div className="space-y-3">
              {orders.map((o) => {
                const isSelected = selectedOrderId === o.id;
                return (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOrderId(o.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer block relative ${
                      isSelected 
                        ? 'bg-gradient-to-r from-[#121217] to-[#0d0d0f] border-[#7b2ff7]/40 shadow-md' 
                        : 'bg-[#0f0f12] border-white/5 hover:border-white/10 hover:bg-white/[0.01]'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute left-0 top-4 bottom-4 w-1 bg-[#7b2ff7] rounded-r-md" />
                    )}

                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold text-[#ff8800]">{o.trackerCode}</span>
                      <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono leading-none ${
                        o.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'
                      }`}>
                        {o.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 font-semibold">{o.items.length} units listed</span>
                      <span className="text-white font-mono font-bold">${o.total.toFixed(2)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right panel: Active tracking timeline */}
          {activeOrder && (
            <div className="lg:col-span-2 rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7b2ff7]/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                <div>
                  <span className="text-xs text-gray-400 block pb-1">Line Tracker</span>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold font-montserrat text-white leading-none">{activeOrder.trackerCode}</h2>
                    <span className="text-xs text-gray-400 font-mono">({activeOrder.date})</span>
                  </div>
                </div>

                {onAccelerateOrderProgress && activeOrder.status !== 'Delivered' && (
                  <button
                    onClick={() => onAccelerateOrderProgress(activeOrder.id)}
                    className="h-8.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10.5px] flex items-center gap-1.5 cursor-pointer transition-all hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] md:self-center self-start"
                  >
                    <Cpu className="h-3.5 w-3.5 animate-spin" />
                    <span>Accelerate Telemetry</span>
                  </button>
                )}
              </div>

              {/* Graphical Timeline steps */}
              <div className="space-y-6 pt-2">
                
                {/* Horizontal / Vertical Progress bar lines */}
                <div className="relative">
                  {/* Background tracks */}
                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-800" />
                  {/* Progress filler */}
                  <div 
                    className="absolute left-4 top-2 w-0.5 bg-gradient-to-b from-[#ff8800] to-[#7b2ff7] transition-all duration-500"
                    style={{ 
                      height: `${getStatusRatio(activeOrder.status) === 100 ? '90%' : 
                               getStatusRatio(activeOrder.status) === 75 ? '65%' :
                               getStatusRatio(activeOrder.status) === 50 ? '35%' : '1%'}` 
                    }}
                  />

                  {/* Nodes list */}
                  <div className="space-y-6 relative z-10 pl-10">
                    {statusStages.map((stage, idx) => {
                      const OrderIcon = stage.icon;
                      
                      // Check stage matching
                      const systemRatio = getStatusRatio(activeOrder.status);
                      const currentStepRatio = (idx + 1) * 25;
                      const isCompleted = systemRatio >= currentStepRatio;
                      const isCurrentActive = activeOrder.status === stage.name;

                      return (
                        <div key={idx} className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            
                            {/* Icon Halo */}
                            <div className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all ${
                              isCompleted 
                                ? 'bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] border-transparent text-white shadow-md' 
                                : isCurrentActive ? 'bg-[#0f0f12] border-[#ff8800]/60 text-[#ff8800]' : 'bg-[#0c0c0e] border-white/5 text-gray-600'
                            }`}>
                              <OrderIcon className="h-4 w-4" />
                            </div>

                            <div>
                              <span className={`text-xs font-bold block ${
                                isCompleted ? 'text-white' : isCurrentActive ? 'text-[#ff8800]' : 'text-gray-500'
                              }`}>
                                {stage.name}
                              </span>
                              <span className="text-[10px] text-gray-500 font-medium block mt-0.5">{stage.label}</span>
                            </div>

                          </div>

                          {isCurrentActive && (
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff8800] opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff8800]"></span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                </div>

              </div>

              {/* Item checklist detail parameters inside shipment logs */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block">Consigned Telemetry Cargo</span>
                
                <div className="space-y-2.5">
                  {activeOrder.items.map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="flex items-center gap-3">
                        <img src={it.product.image} alt={it.product.name} className="h-8 w-12 object-cover rounded-md" />
                        <div>
                          <span className="text-xs font-bold text-white block">{it.product.name}</span>
                          <span className="text-[9.5px] text-gray-400 font-semibold">Qty: {it.quantity} scale node</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#ffd700]">${(it.product.price * it.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3.5 flex justify-between items-center text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#ff8800]" />
                    <span className="font-semibold line-clamp-1">{activeOrder.shippingAddress}</span>
                  </div>
                  <span className="font-mono text-white text-xs font-bold shrink-0">Total Subtotal: ${activeOrder.total.toFixed(2)}</span>
                </div>

              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
