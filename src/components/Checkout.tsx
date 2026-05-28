import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useCheckout } from '../context/CheckoutContext';
import { useTheme } from '../context/ThemeContext';
import { useGSAPHoverAnimation } from '../hooks/useGSAPAnimation';
import { PageTransition } from './PageTransition';
import { Check, Truck, CreditCard, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { staggerContainer, staggerItem } from '../hooks/useFramerTransition';

interface ShippingFormData {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

function Checkout() {
  const { theme } = useTheme();
  const {
    cartItems,
    currentStep,
    setCurrentStep,
    removeFromCart,
    updateQuantity,
    getTotal,
    clearCart,
    setShippingAddress,
    setLastOrder,
  } = useCheckout();

  const [shippingData, setShippingData] = useState<ShippingFormData>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const addressString = `${shippingData.address}, ${shippingData.city}, ${shippingData.state} ${shippingData.zipCode}, ${shippingData.country}`;
    setShippingAddress(addressString);
    setCurrentStep('payment');
  };

  const handlePaymentSubmit = () => {
    // Create order
    const order = {
      id: `ORD-${Date.now()}`,
      items: cartItems,
      total: getTotal(),
      status: 'Processing' as const,
      date: new Date().toISOString(),
      trackerCode: `TRACK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      shippingAddress: `${shippingData.address}, ${shippingData.city}, ${shippingData.state} ${shippingData.zipCode}, ${shippingData.country}`,
    };

    setLastOrder(order);
    clearCart();
    setCurrentStep('confirmation');
  };

  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-gradient-to-b from-[#0d0d1d] to-[#1a1a2e]' : 'bg-gradient-to-b from-gray-50 to-white';
  const textClass = isDark ? 'text-white' : 'text-gray-900';
  const cardClass = isDark ? 'bg-[#252546] border-purple-500/20' : 'bg-white border-purple-200';
  const inputClass = isDark
    ? 'bg-[#1a1a2e] text-white border-purple-500/30 placeholder:text-gray-500'
    : 'bg-white text-gray-900 border-gray-300 placeholder:text-gray-400';

  return (
    <PageTransition className={`min-h-screen ${bgClass} py-12 px-4`}>
      <div className="max-w-6xl mx-auto">
        {/* Progress Steps */}
        <div className="flex justify-between mb-12">
          {(['cart', 'shipping', 'payment', 'confirmation'] as const).map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                  currentStep === step || ['cart', 'shipping', 'payment', 'confirmation'].indexOf(currentStep) > index
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110'
                    : isDark
                    ? 'bg-[#404060] text-gray-400'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {['cart', 'shipping', 'payment', 'confirmation'].indexOf(currentStep) > index ? (
                  <Check size={24} />
                ) : (
                  index + 1
                )}
              </div>
              <span className={`text-sm capitalize ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {step}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Cart Review Step */}
            {currentStep === 'cart' && (
              <motion.div variants={staggerItem} className={`${cardClass} border rounded-xl p-6 backdrop-blur`}>
                <h2 className={`text-2xl font-bold mb-6 ${textClass}`}>Order Summary</h2>

                {cartItems.length === 0 ? (
                  <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item, index) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedSize}`}
                        variants={staggerItem}
                        className={`flex items-center justify-between p-4 rounded-lg ${
                          isDark ? 'bg-[#1a1a2e]' : 'bg-gray-50'
                        }`}
                      >
                        <div className="flex-1">
                          <h3 className={`font-semibold ${textClass}`}>{item.product.name}</h3>
                          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            ${item.product.price} × {item.quantity} = ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-purple-500/20 rounded transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-purple-500/20 rounded transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 hover:bg-red-500/20 rounded transition-colors text-red-500"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </motion.div>
                    ))}

                    <motion.button
                      variants={staggerItem}
                      onClick={() => setCurrentStep('shipping')}
                      className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
                    >
                      Proceed to Shipping
                    </motion.button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Shipping Step */}
            {currentStep === 'shipping' && (
              <motion.form variants={staggerItem} onSubmit={handleShippingSubmit} className={`${cardClass} border rounded-xl p-6 backdrop-blur`}>
                <h2 className={`text-2xl font-bold mb-6 ${textClass}`}>Shipping Address</h2>

                <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
                  <motion.input
                    variants={staggerItem}
                    type="text"
                    placeholder="Full Name"
                    required
                    value={shippingData.fullName}
                    onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}
                  />

                  <motion.input
                    variants={staggerItem}
                    type="email"
                    placeholder="Email"
                    required
                    value={shippingData.email}
                    onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}
                  />

                  <motion.input
                    variants={staggerItem}
                    type="text"
                    placeholder="Address"
                    required
                    value={shippingData.address}
                    onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <motion.input
                      variants={staggerItem}
                      type="text"
                      placeholder="City"
                      required
                      value={shippingData.city}
                      onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                      className={`px-4 py-2 rounded-lg border ${inputClass}`}
                    />
                    <motion.input
                      variants={staggerItem}
                      type="text"
                      placeholder="State"
                      required
                      value={shippingData.state}
                      onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                      className={`px-4 py-2 rounded-lg border ${inputClass}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <motion.input
                      variants={staggerItem}
                      type="text"
                      placeholder="ZIP Code"
                      required
                      value={shippingData.zipCode}
                      onChange={(e) => setShippingData({ ...shippingData, zipCode: e.target.value })}
                      className={`px-4 py-2 rounded-lg border ${inputClass}`}
                    />
                    <motion.input
                      variants={staggerItem}
                      type="text"
                      placeholder="Country"
                      required
                      value={shippingData.country}
                      onChange={(e) => setShippingData({ ...shippingData, country: e.target.value })}
                      className={`px-4 py-2 rounded-lg border ${inputClass}`}
                    />
                  </div>

                  <div className="flex gap-4 mt-6">
                    <motion.button
                      variants={staggerItem}
                      type="button"
                      onClick={() => setCurrentStep('cart')}
                      className={`flex-1 py-3 rounded-lg font-semibold border-2 transition-all ${
                        isDark
                          ? 'border-purple-500 text-purple-400 hover:bg-purple-500/10'
                          : 'border-purple-300 text-purple-600 hover:bg-purple-50'
                      }`}
                    >
                      Back
                    </motion.button>
                    <motion.button
                      variants={staggerItem}
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
                    >
                      Continue to Payment
                    </motion.button>
                  </div>
                </motion.div>
              </motion.form>
            )}

            {/* Payment Step */}
            {currentStep === 'payment' && (
              <motion.div variants={staggerItem} className={`${cardClass} border rounded-xl p-6 backdrop-blur`}>
                <h2 className={`text-2xl font-bold mb-6 ${textClass} flex items-center gap-2`}>
                  <CreditCard size={24} />
                  Payment Method
                </h2>

                <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
                  <motion.div
                    variants={staggerItem}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isDark
                        ? 'bg-[#1a1a2e] border-purple-500/30 hover:border-purple-500'
                        : 'bg-gray-50 border-purple-200 hover:border-purple-500'
                    }`}
                  >
                    <p className="font-semibold mb-4">Credit/Debit Card</p>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Card Number (4111 1111 1111 1111)"
                        className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className={`px-4 py-2 rounded-lg border ${inputClass}`}
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          className={`px-4 py-2 rounded-lg border ${inputClass}`}
                        />
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex gap-4 mt-6">
                    <motion.button
                      variants={staggerItem}
                      type="button"
                      onClick={() => setCurrentStep('shipping')}
                      className={`flex-1 py-3 rounded-lg font-semibold border-2 transition-all ${
                        isDark
                          ? 'border-purple-500 text-purple-400 hover:bg-purple-500/10'
                          : 'border-purple-300 text-purple-600 hover:bg-purple-50'
                      }`}
                    >
                      Back
                    </motion.button>
                    <motion.button
                      variants={staggerItem}
                      onClick={handlePaymentSubmit}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
                    >
                      Place Order
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Confirmation Step */}
            {currentStep === 'confirmation' && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`${cardClass} border rounded-xl p-8 backdrop-blur text-center`}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className="mb-4 inline-block"
                >
                  <Check size={64} className="text-green-500" />
                </motion.div>
                <h2 className={`text-3xl font-bold mb-2 ${textClass}`}>Order Confirmed!</h2>
                <p className={isDark ? 'text-gray-400 mb-6' : 'text-gray-600 mb-6'}>
                  Your order has been placed successfully. Thank you for shopping with us!
                </p>
                <button
                  onClick={() => {
                    setCurrentStep('cart');
                    // Navigate to home or orders page
                  }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                >
                  Continue Shopping
                </button>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <motion.div
            variants={staggerItem}
            className={`${cardClass} border rounded-xl p-6 backdrop-blur h-fit sticky top-4`}
          >
            <h3 className={`text-xl font-bold mb-4 ${textClass} flex items-center gap-2`}>
              <ShoppingBag size={20} />
              Order Summary
            </h3>

            <div className={`space-y-2 mb-4 pb-4 border-b ${isDark ? 'border-purple-500/20' : 'border-purple-200'}`}>
              {cartItems.map((item) => (
                <div key={`${item.product.id}-${item.selectedSize}`} className="flex justify-between text-sm">
                  <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Subtotal</span>
                <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>${getTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Shipping</span>
                <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Free</span>
              </div>
              <div className={`flex justify-between font-bold text-lg pt-2 border-t ${isDark ? 'border-purple-500/20 text-white' : 'border-purple-200'}`}>
                <span>Total</span>
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  ${getTotal().toFixed(2)}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
}

export default Checkout;
