import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Share2, ShoppingBag, X, Check, Eye } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { products } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';

export function WishlistPage() {
  const { items, toggleWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const [activeSizePicker, setActiveSizePicker] = useState(null); // cartItemId tracker

  const handleShareWishlist = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      addToast('🔗 Link copied!', 'info');
    } catch (e) {
      addToast('Failed to copy link', 'error');
    }
  };

  const handleMoveToCart = (prodId, size) => {
    const originalProd = products.find((p) => p.id === prodId);
    if (originalProd) {
      addToCart(originalProd, size, originalProd.colors[0] || 'Black', 1);
      toggleWishlist(originalProd); // remove from wishlist on move to cart
      setActiveSizePicker(null);
    }
  };

  // Recommendation products (not in wishlist)
  const recommendations = React.useMemo(() => {
    const savedIds = items.map((x) => x.id);
    return products
      .filter((p) => !savedIds.includes(p.id))
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
  }, [items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-stone-200 dark:border-stone-850">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 flex items-center gap-2">
            My Wishlist
            <span className="text-sm font-sans font-bold bg-stone-100 dark:bg-stone-850 text-stone-600 dark:text-stone-300 px-2 py-0.5 rounded-full">
              {wishlistCount}
            </span>
          </h1>
          <p className="text-xs text-stone-450 mt-1 font-bold">
            Items saved for later review.
          </p>
        </div>

        {wishlistCount > 0 && (
          <button
            onClick={handleShareWishlist}
            className="flex items-center gap-1.5 px-4 py-2 border border-stone-250 dark:border-stone-800 rounded-xl text-xs font-bold text-stone-700 dark:text-stone-300 hover:border-stone-300 transition-colors shadow-xs"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share Wishlist
          </button>
        )}
      </div>

      {items.length === 0 ? (
        /* EMPTY STATE */
        <div className="flex flex-col items-center justify-center py-20 p-6 border border-stone-150 dark:border-stone-850 rounded-2xl bg-white dark:bg-stone-900/10 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-950 flex items-center justify-center border border-stone-100 dark:border-stone-800 text-stone-300 dark:text-stone-750">
            <Heart className="w-8 h-8 text-stone-300 dark:text-stone-750" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">Your wishlist is empty</h3>
            <p className="text-xs text-stone-450 dark:text-stone-500 max-w-[260px] leading-relaxed mx-auto">
              Discover products you'll love and tap the heart icon to save them here.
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
        /* SAVED ITEMS GRID */
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => {
            // Find full product details
            const prod = products.find((p) => p.id === item.id) || prod;
            const inStock = prod.inStock;
            
            return (
              <div
                key={item.id}
                className="group relative flex flex-col w-full bg-white dark:bg-stone-900/40 rounded-2xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Thumbnail aspect 3/4 */}
                <div className="relative aspect-[3/4] bg-stone-100 dark:bg-stone-950 overflow-hidden">
                  
                  {/* Remove cross top-right */}
                  <button
                    onClick={() => toggleWishlist(prod)}
                    className="absolute top-3 right-3 z-10 p-1.5 rounded-full glassmorphism text-stone-600 dark:text-stone-300 border border-stone-200/50 hover:bg-stone-50 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <Link to={`/products/${prod.id}`} className="block w-full h-full">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>

                  {/* Stock status badge bottom-left */}
                  <div className="absolute bottom-3 left-3 z-10">
                    <span className={`text-[9px] font-sans font-bold tracking-wide uppercase px-2 py-0.5 rounded shadow-sm ${inStock ? 'bg-green-600 text-white' : 'bg-red-500 text-white'}`}>
                      {inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {/* Discount badge */}
                  {prod.discount > 0 && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="text-[9px] font-sans font-bold uppercase px-2 py-0.5 bg-red-500 text-white rounded">
                        Sale -{prod.discount}%
                      </span>
                    </div>
                  )}
                </div>

                {/* Info and action button */}
                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-[10px] font-sans font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest block mb-0.5">
                    {prod.brand}
                  </span>
                  <Link to={`/products/${prod.id}`}>
                    <h3 className="text-xs sm:text-sm font-bold text-stone-850 dark:text-stone-200 line-clamp-1 mb-2 hover:text-amber-500 transition-colors">
                      {item.name}
                    </h3>
                  </Link>
                  <div className="flex justify-between items-baseline mb-4 mt-auto">
                    <span className="text-xs text-stone-400 font-sans">Price</span>
                    <span className="text-sm font-black text-stone-950 dark:text-stone-100">${item.price}</span>
                  </div>

                  {/* Add to Cart size selector triggers */}
                  {inStock ? (
                    activeSizePicker !== item.id ? (
                      <button
                        onClick={() => setActiveSizePicker(item.id)}
                        className="w-full py-2.5 rounded-full bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-[10px] tracking-wider uppercase hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Move to Cart
                      </button>
                    ) : (
                      <div className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-xl p-2 flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-[9px] font-sans font-bold text-stone-400 uppercase tracking-wider">
                          <span>Select Size</span>
                          <button onClick={() => setActiveSizePicker(null)}>
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {prod.sizes.map((sz) => (
                            <button
                              key={sz}
                              onClick={() => handleMoveToCart(item.id, sz)}
                              className="w-7 h-7 rounded border border-stone-200 text-[10px] font-sans font-bold flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors"
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  ) : (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-full border border-stone-200 dark:border-stone-850 text-stone-400 dark:text-stone-600 bg-stone-100 dark:bg-stone-900 font-sans font-bold text-[10px] tracking-wider uppercase cursor-not-allowed text-center"
                    >
                      Out of Stock
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* RECOMMENDATIONS ("You Might Also Like") */}
      <section className="mt-16 sm:mt-24 border-t border-stone-250 dark:border-stone-800 pt-10">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight mb-8">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {recommendations.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

    </div>
  );
}
