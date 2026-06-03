import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';

export function CartDrawer({ isOpen, onClose }) {
  const { items, removeFromCart, updateQuantity, cartCount, cartTotal } = useCart();
  const drawerRef = useRef(null);
  const navigate = useNavigate();

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const freeShippingThreshold = 100;
  const shippingRemaining = Math.max(0, freeShippingThreshold - cartTotal);
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    onClose();
    navigate('/cart');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-sm"
          />

          {/* Cart Drawer panel */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex flex-col w-full max-w-[420px] bg-white dark:bg-stone-900 border-l border-stone-100 dark:border-stone-850 shadow-2xl h-full"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-stone-100 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-stone-900 dark:text-stone-100" />
                <h2 className="text-base font-bold font-sans text-stone-950 dark:text-stone-50">
                  Cart ({cartCount})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Gauge */}
            {cartCount > 0 && (
              <div className="p-5 bg-stone-50 dark:bg-stone-950 border-b border-stone-100 dark:border-stone-850">
                <div className="text-xs font-medium text-stone-700 dark:text-stone-300 font-sans mb-2">
                  {shippingRemaining > 0 ? (
                    <span>
                      You are <span className="font-bold text-amber-600">${shippingRemaining.toFixed(2)}</span> away from <strong>Free Shipping</strong>!
                    </span>
                  ) : (
                    <span className="text-green-600 font-bold">
                      🎉 Your order qualifies for FREE Shipping!
                    </span>
                  )}
                </div>
                <div className="w-full h-1.5 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Scrollable list */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 gap-4">
                  <div className="w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-950 flex items-center justify-center text-stone-300 dark:text-stone-800 border border-stone-100 dark:border-stone-850">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">Your cart is empty</h3>
                    <p className="text-xs text-stone-400 dark:text-stone-550 mt-1 max-w-[240px] mx-auto">
                      Discover premium, carefully curated styles to fill your wardrobe.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/products');
                    }}
                    className="py-2.5 px-6 rounded-full bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-xs tracking-wider uppercase hover:scale-[1.02] active:scale-95 transition-all shadow-sm"
                  >
                    Shop Now
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex gap-4 p-3 rounded-xl border border-stone-100 dark:border-stone-850 bg-stone-50/50 dark:bg-stone-950/20 hover:border-stone-200 dark:hover:border-stone-800 transition-all relative group"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-24 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-950 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-col flex-grow min-w-0 pr-6">
                      <span className="text-[9px] font-sans font-bold tracking-wider text-stone-400 dark:text-stone-550 uppercase">
                        {item.brand}
                      </span>
                      <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate font-sans">
                        {item.name}
                      </h4>
                      <div className="flex gap-2 items-center text-[10px] text-stone-450 mt-1">
                        <span className="bg-stone-100 dark:bg-stone-850 px-1.5 py-0.5 rounded font-sans uppercase font-bold text-stone-600 dark:text-stone-300">
                          {item.size}
                        </span>
                        <span className="bg-stone-100 dark:bg-stone-850 px-1.5 py-0.5 rounded font-sans text-stone-600 dark:text-stone-300 flex items-center gap-1">
                          <span
                            className="w-1.5 h-1.5 rounded-full inline-block border border-stone-300"
                            style={{ backgroundColor: item.color === 'White' ? '#fff' : (item.color === 'Black' ? '#1c1917' : '#8c8c8c') }}
                          />
                          {item.color}
                        </span>
                      </div>

                      {/* Stepper & Line Price */}
                      <div className="flex items-center justify-between mt-auto pt-2">
                        {/* Stepper */}
                        <div className="flex items-center border border-stone-250 dark:border-stone-800 rounded-full px-1 py-0.5 bg-white dark:bg-stone-900 shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1 rounded-full text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold font-sans w-6 text-center text-stone-800 dark:text-stone-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1 rounded-full text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 transition-colors"
                            aria-label="Increase quantity"
                            disabled={item.quantity >= item.maxStock}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="text-xs font-black text-stone-900 dark:text-stone-50">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Delete button top right */}
                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="absolute top-3 right-3 text-stone-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer summary */}
            {items.length > 0 && (
              <div className="p-5 border-t border-stone-100 dark:border-stone-800 space-y-4 bg-stone-50 dark:bg-stone-950/30">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between font-sans">
                    <span className="text-stone-500">Shipping</span>
                    <span className="font-semibold text-stone-800 dark:text-stone-250">
                      {cartTotal >= freeShippingThreshold ? 'FREE' : '$9.99'}
                    </span>
                  </div>
                  <div className="flex justify-between font-sans pt-1 border-t border-stone-200/50 dark:border-stone-800/50">
                    <span className="text-stone-900 dark:text-stone-250 font-bold">Subtotal</span>
                    <span className="text-base font-black text-stone-900 dark:text-stone-50">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-sans font-bold text-xs tracking-widest uppercase shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Proceed to Checkout
                  </button>
                  
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/cart');
                    }}
                    className="w-full py-3 rounded-full border border-stone-250 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-850 font-sans font-bold text-[10px] tracking-wider uppercase text-stone-600 dark:text-stone-300 transition-colors"
                  >
                    View Full Cart
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
