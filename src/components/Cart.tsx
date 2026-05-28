import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Product, Order } from '../types';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  Tag, 
  CreditCard, 
  Check, 
  Briefcase, 
  Truck, 
  ArrowRight,
  ShieldCheck,
  PartyPopper
} from 'lucide-react';

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (orderData: Omit<Order, 'id' | 'date' | 'trackerCode'>) => void;
  onNavigate: (view: any) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function Cart({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout,
  onNavigate,
  addToast
}: CartProps) {
  
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); 
  const [shippingAddress, setShippingAddress] = useState('Ankur Space Lab, Bangalore, India');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showInvoiceCheck, setShowInvoiceCheck] = useState(false);

  // Compute values
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const taxRatio = 0.08; // 8% system charge
  const estimatedTax = subtotal * taxRatio;
  const deliveryCharge = subtotal > 150 ? 0 : 15;
  const discountAmount = subtotal * appliedDiscount;
  const total = subtotal + estimatedTax + deliveryCharge - discountAmount;

  // Handle promo
  const verifyPromo = () => {
    if (promoCode.toUpperCase() === 'ANKUR20') {
      setAppliedDiscount(0.20); // 20% off
      addToast('Promo key verified: 20% Discount applied to cart!', 'success');
    } else {
      addToast('Invalid promo coupon. Please try using ANKUR20.', 'error');
    }
  };

  // Submit secure checkout
  const submitCheckout = async () => {
    if (cartItems.length === 0) {
      addToast('Your cart is empty. Fill it first!', 'error');
      return;
    }

    setIsCheckingOut(true);

    // Dynamic fake networking delay
    setTimeout(() => {
      onCheckout({
        items: cartItems,
        total,
        status: 'Processing',
        shippingAddress
      });
      setIsCheckingOut(false);
      setShowInvoiceCheck(true);
      addToast('Acquisition payment finalized. Order placed!', 'success');
    }, 1500);
  };

  return (
    <div id="shopping-cart-view" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Page header banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl">
        <div className="absolute top-0 right-10 w-32 h-32 bg-[#ffd700]/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShoppingCart className="h-4 w-4 text-[#ffd700]" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400">Shopping Cart</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-montserrat tracking-tight text-white">
              Inventory Bags & Billing
            </h1>
          </div>
          <span className="text-xs font-mono font-bold bg-[#ffd700]/10 text-[#ffd700] px-3.5 py-1.5 rounded-full">
            {cartItems.length} item{cartItems.length === 1 ? '' : 's'} registered
          </span>
        </div>
      </div>

      {cartItems.length === 0 && !showInvoiceCheck ? (
        <div className="rounded-3xl border border-dashed border-white/10 p-16 text-center space-y-4 bg-white/[0.01]">
          <div className="h-14 w-14 rounded-2xl bg-[#ffd700]/10 text-[#ffd700] flex items-center justify-center mx-auto">
            <ShoppingCart className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Your Cart is Currently Empty</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
              Expedite your developer process with high-speed microservices or custom mechanical keycaps.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('shop')}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] text-white font-bold text-xs hover:shadow-lg transition-all cursor-pointer"
          >
            Explore Cybernetic Marketplace
          </button>
        </div>
      ) : showInvoiceCheck ? (
        // Checkout finalized invoice screen block
        <div className="rounded-3xl border border-white/5 bg-[#0a0a0c] p-8 md:p-12 text-center space-y-6 max-w-xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto shadow-md">
            <PartyPopper className="h-8 w-8 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold font-montserrat text-white bg-gradient-to-r from-emerald-400 to-[#ff8800] bg-clip-text text-transparent">
              Order Dispatched Successfully
            </h2>
            <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
              Your assets have been logged. Access real-time delivery progressions and trackers instantly!
            </p>
          </div>

          <div className="pt-4 border-t border-white/5 flex gap-3 justify-center">
            <button
              onClick={() => {
                setShowInvoiceCheck(false);
                onNavigate('orders');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#7b2ff7] hover:bg-[#7b2ff7]/85 text-white font-bold text-xs cursor-pointer shadow-lg transition-transform hover:scale-102 flex items-center gap-1.5"
            >
              <Truck className="h-4 w-4" />
              Track Delivery
            </button>
            <button
              onClick={() => {
                setShowInvoiceCheck(false);
                onNavigate('shop');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#1e1f20] hover:bg-[#2e2f30] text-gray-300 font-bold text-xs cursor-pointer text-center"
            >
              Purchase More
            </button>
          </div>
        </div>
      ) : (
        // Regular Cart grid listings
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Cart items list section */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div 
                key={item.product.id}
                className="rounded-2xl bg-[#0f0f12] border border-white/5 p-4 flex flex-col sm:flex-row items-center gap-4 hover:border-white/10 transition-all shadow-md group relative"
              >
                <div className="h-20 w-32 rounded-xl overflow-hidden bg-black/40 shrink-0">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="h-full w-full object-cover group-hover:scale-108 transition-transform duration-300"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono tracking-widest text-[#ff8800] uppercase font-bold">{item.product.category}</span>
                    <button 
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-gray-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/5 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="text-sm font-bold text-white truncate">{item.product.name}</h3>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs font-mono font-bold text-[#ffd700]">${item.product.price.toFixed(2)}</span>
                    {item.selectedSize && (
                      <span className="text-[10px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-md font-semibold">
                        Config: {item.selectedSize}
                      </span>
                    )}
                  </div>
                </div>

                {/* Counter buttons */}
                <div className="flex items-center gap-2.5 bg-[#050505] p-1.5 rounded-xl border border-white/5 shrink-0">
                  <button
                    onClick={() => item.quantity > 1 && onUpdateQuantity(item.product.id, item.quantity - 1)}
                    className="h-7 w-7 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center font-mono text-xs font-bold text-white">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    className="h-7 w-7 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Pricing checklist & Billing Summary */}
          <div className="lg:col-span-1 space-y-6">
            
            <div className="rounded-2xl p-6 bg-[#0f0f12] border border-white/5 space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#ffd700]/50 to-transparent" />
              
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-montserrat">Billing Matrix</h2>

              <div className="space-y-3.5 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-mono text-white">${subtotal.toFixed(2)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-[#ff8800]">
                    <span>Discount (ANKUR20)</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-mono text-white">${estimatedTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Digital Escrow Delivery</span>
                  <span className="font-mono text-white">
                    {deliveryCharge === 0 ? 'FREE' : `$${deliveryCharge.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-white/5 pt-3.5 flex justify-between text-sm font-bold text-white">
                  <span>Total Due</span>
                  <span className="font-mono text-[#ffd700]">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo input code section */}
              <div className="space-y-2 pt-2 border-t border-white/5">
                <span className="text-[10px] text-gray-400 font-bold block">Apply Premium Coupon</span>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
                    <input 
                      type="text" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="e.g., ANKUR20"
                      className="w-full bg-[#050505] border border-white/10 text-xs pl-9 pr-3 py-2.5 rounded-xl font-mono uppercase text-[#ff8800] placeholder-gray-600 focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={verifyPromo}
                    className="px-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold transition-colors cursor-pointer border border-white/10"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Shipping Address bar */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] text-gray-400 font-bold block">Delivery Target Terminal</span>
                <input 
                  type="text"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full bg-[#050505] border border-white/10 text-xs px-3.5 py-2.5 rounded-xl text-gray-300 focus:outline-none focus:border-[#7b2ff7]"
                />
              </div>

              {/* CTA Checkout submit */}
              <button
                onClick={submitCheckout}
                disabled={isCheckingOut}
                className="w-full py-3 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] text-white font-bold text-xs shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <>
                    <div className="h-4.5 w-4.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Processing Secure Escrow...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    <span>Finalize Secure Checkout</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1 text-[9.5px] text-gray-500 font-medium">
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                <span>SSL Encrypted Neural Sandbox Guarantee</span>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
