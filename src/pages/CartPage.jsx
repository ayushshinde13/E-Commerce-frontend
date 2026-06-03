import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Trash2, Heart, Plus, Minus, ArrowLeft, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { useToast } from '../hooks/useToast';
import { products } from '../data/products';

export function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Coupon promo code states
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // decimal e.g. 0.1 for 10%
  const [promoError, setPromoError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0); // to retrigger CSS shake

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'SAVE10') {
      setAppliedDiscount(0.1);
      setPromoError(false);
      addToast('✓ Promo code applied', 'success');
    } else {
      setPromoError(true);
      setShakeKey((prev) => prev + 1); // trigger shake animation
      addToast('✗ Invalid promo code', 'error');
    }
  };

  const handleSaveForLater = (item) => {
    // Find original product object
    const product = products.find((p) => p.id === item.id);
    if (product) {
      if (!isWishlisted(product.id)) {
        toggleWishlist(product);
      } else {
        addToast('Already in wishlist', 'info');
      }
      removeFromCart(item.cartItemId);
    }
  };

  const handleCheckoutSubmit = () => {
    addToast('✓ Checkout successful! Thank you.', 'success');
    clearCart();
    navigate('/');
  };

  // Calculations
  const shippingThreshold = 100;
  const shippingCost = cartTotal >= shippingThreshold || cartTotal === 0 ? 0 : 9.99;
  const discountAmount = cartTotal * appliedDiscount;
  const taxableTotal = Math.max(0, cartTotal - discountAmount);
  const estimatedTax = taxableTotal * 0.085; // 8.5%
  const finalTotal = taxableTotal + shippingCost + estimatedTax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-left">
      
      <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 mb-8">
        Review Your Selection
      </h1>

      {items.length === 0 ? (
        /* EMPTY STATE */
        <div className="flex flex-col items-center justify-center py-24 p-6 border border-stone-150 dark:border-stone-850 rounded-2xl bg-white dark:bg-stone-900/10 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-950 flex items-center justify-center border border-stone-100 dark:border-stone-800 text-stone-300 dark:text-stone-750">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">Your shopping cart is empty</h3>
            <p className="text-xs text-stone-450 dark:text-stone-500 max-w-[260px] leading-relaxed mx-auto">
              You haven't added any premium styles to your selection yet.
            </p>
          </div>
          <Link
            to="/products"
            className="py-2.5 px-6 rounded-full bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-xs tracking-wider uppercase hover:scale-[1.02] active:scale-95 transition-all shadow-sm"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        /* TWO COLUMN CART */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT: CART ITEMS (65%) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200 dark:border-stone-800">
              <span className="text-xs font-bold font-sans uppercase tracking-widest text-stone-400">
                Garments ({cartCount})
              </span>
              <button
                onClick={clearCart}
                className="text-xs font-semibold text-stone-450 hover:text-red-500 transition-colors font-sans"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.cartItemId}
                    layout
                    exit={{ opacity: 0, x: -50, transition: { duration: 0.25 } }}
                    className="flex flex-col sm:flex-row gap-5 p-4 rounded-2xl border border-stone-150 dark:border-stone-850 bg-white dark:bg-stone-900/40 relative shadow-xs"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-full sm:w-28 aspect-[3/4] sm:h-36 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-950 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-col flex-grow min-w-0 pr-6">
                      <span className="text-[10px] font-sans font-bold tracking-widest text-amber-600 dark:text-amber-500 uppercase block mb-0.5">
                        {item.brand}
                      </span>
                      <Link to={`/products/${item.id}`} className="hover:text-amber-600 transition-colors">
                        <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 font-sans truncate">
                          {item.name}
                        </h3>
                      </Link>
                      
                      {/* Specs */}
                      <div className="flex gap-2 items-center text-[10px] text-stone-500 dark:text-stone-400 mt-1 font-semibold">
                        <span className="bg-stone-100 dark:bg-stone-850 px-2 py-0.5 rounded font-sans uppercase font-bold text-stone-600 dark:text-stone-300">
                          Size: {item.size}
                        </span>
                        <span className="bg-stone-100 dark:bg-stone-850 px-2 py-0.5 rounded font-sans text-stone-600 dark:text-stone-300 flex items-center gap-1.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full inline-block border border-stone-300"
                            style={{ backgroundColor: item.color === 'White' ? '#fff' : (item.color === 'Black' ? '#1c1917' : '#8c8c8c') }}
                          />
                          {item.color}
                        </span>
                      </div>

                      {/* Stepper and price line */}
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100 dark:border-stone-850/50 mt-4 sm:mt-0">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-stone-250 dark:border-stone-800 rounded-full px-1.5 py-0.5 bg-white dark:bg-stone-950 shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1.5 rounded-full text-stone-550 hover:text-stone-700 dark:hover:text-stone-300"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold font-sans w-8 text-center text-stone-800 dark:text-stone-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1.5 rounded-full text-stone-550 hover:text-stone-700 dark:hover:text-stone-300"
                            aria-label="Increase quantity"
                            disabled={item.quantity >= item.maxStock}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price Calculations */}
                        <div className="text-right">
                          <span className="text-sm font-black text-stone-950 dark:text-stone-50 block">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <span className="text-[10px] text-stone-400 font-medium block">
                            ${item.price} each
                          </span>
                        </div>
                      </div>

                    </div>

                    {/* Actions row: Save/Delete */}
                    <div className="absolute top-4 right-4 flex gap-1 items-center">
                      {/* Save For Later */}
                      <button
                        onClick={() => handleSaveForLater(item)}
                        className="p-1.5 rounded-full text-stone-400 hover:text-pink-500 transition-colors"
                        title="Save for Later (Wishlist)"
                        aria-label="Save for later"
                      >
                        <Heart className="w-4 h-4" />
                      </button>
                      {/* Remove item */}
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="p-1.5 rounded-full text-stone-400 hover:text-red-500 transition-colors"
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-stone-600 hover:text-amber-500 transition-colors font-sans uppercase pt-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>

          {/* RIGHT: ORDER SUMMARY (35%) */}
          <div className="space-y-6 lg:sticky lg:top-24 bg-white dark:bg-stone-900/40 border border-stone-150 dark:border-stone-850 rounded-2xl p-6 shadow-sm">
            <h2 className="text-base font-bold font-sans text-stone-950 dark:text-stone-100 uppercase tracking-widest pb-3 border-b border-stone-150 dark:border-stone-800">
              Order Summary
            </h2>

            {/* Summary items */}
            <div className="space-y-3.5 text-xs font-semibold text-stone-550 dark:text-stone-400 font-sans border-b border-stone-150 dark:border-stone-800 pb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-stone-950 dark:text-stone-50 font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              
              {/* Promo Code Discount */}
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-green-600 font-bold">
                  <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Promo Discount (10%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-stone-950 dark:text-stone-50 font-bold">
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span>Estimated Tax (8.5%)</span>
                <span className="text-stone-950 dark:text-stone-50 font-bold">${estimatedTax.toFixed(2)}</span>
              </div>
            </div>

            {/* Total Row */}
            <div className="flex justify-between items-baseline font-sans py-2">
              <span className="text-sm font-bold text-stone-950 dark:text-stone-200">Total</span>
              <span className="text-xl font-black text-stone-950 dark:text-stone-50">
                ${finalTotal.toFixed(2)}
              </span>
            </div>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-850">
              <span className="text-[10px] font-bold text-stone-450 uppercase tracking-wider block">Have a promo code?</span>
              <div
                className={`flex gap-2 relative ${
                  promoError ? 'animate-shake' : ''
                }`}
                key={shakeKey}
              >
                <input
                  type="text"
                  placeholder="Enter code (e.g. SAVE10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-transparent ${
                    promoError ? 'border-red-500 bg-red-50 dark:bg-red-950/10' : 'border-stone-250 dark:border-stone-800'
                  }`}
                />
                <button
                  type="submit"
                  className="py-2 px-4 rounded-xl bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-xs uppercase"
                >
                  Apply
                </button>
              </div>
              {promoError && (
                <span className="text-[10px] text-red-500 font-bold block">Invalid code. Try "SAVE10"</span>
              )}
              {appliedDiscount > 0 && (
                <span className="text-[10px] text-green-600 font-bold block">"SAVE10" code successfully applied!</span>
              )}
            </form>

            {/* Action Checkout button */}
            <div className="space-y-4 pt-4 border-t border-stone-100 dark:border-stone-850">
              <button
                onClick={handleCheckoutSubmit}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-sans font-bold text-xs tracking-widest uppercase shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-98 transition-all"
              >
                Proceed to Checkout
              </button>

              {/* Payment methods badges */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex flex-wrap gap-2 text-stone-400 dark:text-stone-600">
                  {/* Visually simulated payment methods logos */}
                  {['Visa', 'Mastercard', 'PayPal', 'ApplePay', 'GooglePay'].map((brand) => (
                    <span
                      key={brand}
                      className="text-[9px] font-sans font-black tracking-widest uppercase border border-stone-200 dark:border-stone-800 rounded px-1.5 py-0.5 bg-stone-50 dark:bg-stone-900/60 text-stone-500"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
                <span className="text-[9px] font-semibold text-stone-450 flex items-center gap-1 leading-none font-sans uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                  🔒 Secure 256-bit SSL checkout
                </span>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
