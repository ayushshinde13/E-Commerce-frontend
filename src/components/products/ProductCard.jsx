import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';

export function ProductCard({ product, variant = 'grid', showQuickAdd = true }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);
  const [showSizes, setShowSizes] = useState(false);

  const favorited = isWishlisted(product.id);

  const handleQuickAdd = (size) => {
    addToCart(product, size, product.colors[0] || 'Black', 1);
    setShowSizes(false);
  };

  // Determine badges
  const renderBadges = () => {
    const badges = [];
    if (product.isNew) badges.push({ text: 'New', bg: 'bg-stone-900 text-white dark:bg-stone-50 dark:text-stone-900' });
    if (product.discount > 0) badges.push({ text: `Sale -${product.discount}%`, bg: 'bg-red-500 text-white' });
    if (product.tags && product.tags.includes('bestseller')) badges.push({ text: 'Bestseller', bg: 'bg-amber-500 text-white' });
    if (product.tags && product.tags.includes('trending')) badges.push({ text: 'Trending', bg: 'bg-orange-500 text-white' });
    if (product.tags && product.tags.includes('limited')) badges.push({ text: 'Limited', bg: 'bg-purple-500 text-white' });

    return (
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 pointer-events-none">
        {badges.map((b, i) => (
          <span key={i} className={`text-[10px] font-sans font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm ${b.bg}`}>
            {b.text}
          </span>
        ))}
      </div>
    );
  };

  // 1. Grid Variant
  if (variant === 'grid') {
    return (
      <motion.div
        className="group relative flex flex-col w-full bg-white dark:bg-stone-900/40 rounded-2xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-lg transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowSizes(false);
        }}
        initial={{ y: 0 }}
        whileHover={{ y: -4 }}
      >
        {/* Image Frame */}
        <div className="relative aspect-[3/4] bg-stone-100 dark:bg-stone-950 overflow-hidden">
          {renderBadges()}

          {/* Wishlist Toggle Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className="absolute top-3 right-3 z-10 p-2 rounded-full glassmorphism border border-stone-200/50 dark:border-stone-800/50 hover:bg-stone-50 dark:hover:bg-stone-850 hover:scale-105 active:scale-95 transition-all text-stone-600 dark:text-stone-300"
            aria-label="Toggle Wishlist"
          >
            <motion.div whileTap={{ scale: 1.3 }}>
              <Heart
                className={`w-4 h-4 transition-colors ${favorited ? 'fill-pink-500 text-pink-500' : 'text-stone-600 dark:text-stone-300'}`}
              />
            </motion.div>
          </button>

          {/* Dual Image Hover Crossfade Link */}
          <Link to={`/products/${product.id}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            {product.images[1] && (
              <img
                src={product.images[1]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100"
                loading="lazy"
              />
            )}
          </Link>

          {/* Quick Add Button Overlay */}
          {showQuickAdd && product.inStock && (
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex justify-center z-10">
              {!showSizes ? (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setShowSizes(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-650 text-white font-sans font-semibold text-xs tracking-wider uppercase shadow-md hover:shadow-lg transition-all scale-95 hover:scale-100"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Quick Add
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full bg-white dark:bg-stone-900 rounded-xl p-2.5 shadow-xl border border-stone-200 dark:border-stone-750 flex flex-col gap-1.5"
                >
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-wider">Select Size</span>
                    <button onClick={() => setShowSizes(false)} className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => handleQuickAdd(sz)}
                        className="w-8 h-8 rounded-full border border-stone-200 dark:border-stone-850 text-xs font-semibold flex items-center justify-center hover:bg-stone-900 hover:text-white dark:hover:bg-white dark:hover:text-stone-900 transition-colors"
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Out of Stock banner overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-stone-900/60 flex items-center justify-center pointer-events-none">
              <span className="text-white text-xs font-sans tracking-widest font-bold uppercase border-2 border-white px-3 py-1 bg-stone-950/40">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Brand */}
          <span className="text-[10px] font-sans text-amber-600 dark:text-amber-500 font-bold uppercase tracking-widest mb-1">
            {product.brand}
          </span>
          {/* Title */}
          <Link to={`/products/${product.id}`} className="group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            <h3 className="text-sm font-semibold tracking-tight text-stone-900 dark:text-stone-100 line-clamp-1 mb-1.5 font-sans">
              {product.name}
            </h3>
          </Link>
          
          {/* Color swatches */}
          <div className="flex items-center gap-1.5 mb-2.5">
            {product.colors.slice(0, 3).map((col) => (
              <span
                key={col}
                className="w-2.5 h-2.5 rounded-full border border-stone-300 dark:border-stone-700 shadow-sm"
                style={{ backgroundColor: product.colorHex[col] }}
                title={col}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[9px] font-sans text-stone-500 dark:text-stone-400 font-semibold leading-none">
                +{product.colors.length - 3}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between">
            {/* Rating */}
            <div className="flex items-center gap-1 text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-stone-700 dark:text-stone-300">{product.rating}</span>
              <span className="text-stone-400 dark:text-stone-500 text-[10px]">({product.reviewCount})</span>
            </div>
            {/* Pricing */}
            <div className="flex items-center gap-1.5">
              {product.discount > 0 && (
                <span className="text-xs text-stone-400 dark:text-stone-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
              <span className="text-sm font-bold text-stone-950 dark:text-stone-50">
                ${product.price}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // 2. List Variant
  if (variant === 'list') {
    return (
      <div className="relative flex flex-col md:flex-row w-full bg-white dark:bg-stone-900/40 rounded-2xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm p-4 gap-6 hover:shadow-md transition-shadow duration-300">
        {/* Image block */}
        <div className="relative w-full md:w-48 aspect-[3/4] rounded-xl overflow-hidden flex-shrink-0 bg-stone-100 dark:bg-stone-950">
          {renderBadges()}
          <Link to={`/products/${product.id}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </Link>
          {!product.inStock && (
            <div className="absolute inset-0 bg-stone-900/60 flex items-center justify-center pointer-events-none">
              <span className="text-white text-[10px] font-sans tracking-wider font-bold uppercase border border-white px-2 py-0.5">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content right */}
        <div className="flex flex-col flex-grow py-1">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-500 uppercase tracking-widest block mb-1">
                {product.brand}
              </span>
              <Link to={`/products/${product.id}`}>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 font-sans mb-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  {product.name}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mb-2 text-xs">
                <div className="flex items-center gap-0.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-stone-700 dark:text-stone-300">{product.rating}</span>
                </div>
                <span className="text-stone-400 dark:text-stone-500">({product.reviewCount} reviews)</span>
                <span className="text-stone-300 dark:text-stone-700">|</span>
                <span className="text-stone-550 dark:text-stone-450 font-medium capitalize text-[11px] bg-stone-100 dark:bg-stone-850 px-2 py-0.5 rounded">
                  {product.gender}
                </span>
              </div>
            </div>

            {/* Price section */}
            <div className="flex flex-col items-end flex-shrink-0">
              <div className="flex items-center gap-2">
                {product.discount > 0 && (
                  <span className="text-sm text-stone-450 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                <span className="text-lg font-black text-stone-950 dark:text-stone-50">
                  ${product.price}
                </span>
              </div>
              {product.discount > 0 && (
                <span className="text-xs font-bold text-red-500">
                  {product.discount}% OFF
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-stone-500 dark:text-stone-400 line-clamp-2 mb-4 font-sans leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector Inline and actions */}
          <div className="mt-auto pt-4 border-t border-stone-100 dark:border-stone-850 flex flex-wrap gap-4 items-center justify-between">
            {/* Color swatches */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-stone-400 dark:text-stone-500 font-medium mr-1">Colors:</span>
              {product.colors.map((col) => (
                <span
                  key={col}
                  className="w-3.5 h-3.5 rounded-full border border-stone-300 dark:border-stone-700 shadow-sm"
                  style={{ backgroundColor: product.colorHex[col] }}
                  title={col}
                />
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-2.5 rounded-xl border transition-colors ${favorited ? 'border-pink-300 bg-pink-50 text-pink-600 dark:border-pink-900/50 dark:bg-pink-950/20' : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-850'}`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
              </button>
              
              {product.inStock ? (
                !showSizes ? (
                  <button
                    onClick={() => setShowSizes(true)}
                    className="flex items-center gap-2 py-2.5 px-5 rounded-full bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-xs tracking-wider uppercase hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Select Size
                  </button>
                ) : (
                  <div className="flex items-center gap-1 bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-full px-2 py-1">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => handleQuickAdd(sz)}
                        className="w-7 h-7 rounded-full text-[10px] font-sans font-bold flex items-center justify-center hover:bg-amber-500 hover:text-white dark:text-stone-300 transition-all"
                      >
                        {sz}
                      </button>
                    ))}
                    <button
                      onClick={() => setShowSizes(false)}
                      className="text-stone-450 hover:text-stone-600 dark:text-stone-500 dark:hover:text-stone-300 p-1"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )
              ) : (
                <button
                  disabled
                  className="py-2.5 px-5 rounded-full border border-stone-200 dark:border-stone-850 text-stone-400 dark:text-stone-600 bg-stone-100 dark:bg-stone-900 font-sans font-bold text-xs tracking-wider uppercase cursor-not-allowed"
                >
                  Out of Stock
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Compact Variant
  if (variant === 'compact') {
    return (
      <div className="group flex flex-col w-full bg-white dark:bg-stone-900/40 rounded-xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow">
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 dark:bg-stone-950">
          <Link to={`/products/${product.id}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
          </Link>
          {!product.inStock && (
            <div className="absolute inset-0 bg-stone-900/40 flex items-center justify-center pointer-events-none">
              <span className="text-white text-[9px] font-sans tracking-wide uppercase px-2 py-0.5 bg-black/60 rounded">
                Out of Stock
              </span>
            </div>
          )}
        </div>
        <div className="p-3 flex flex-col flex-grow">
          <span className="text-[9px] font-sans font-semibold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
            {product.brand}
          </span>
          <Link to={`/products/${product.id}`} className="hover:text-amber-600 transition-colors">
            <h4 className="text-xs font-bold text-stone-850 dark:text-stone-200 line-clamp-1 mb-1 mt-0.5">
              {product.name}
            </h4>
          </Link>
          <div className="mt-auto flex justify-between items-center text-xs font-bold text-stone-950 dark:text-stone-50">
            <span>${product.price}</span>
            {product.discount > 0 && (
              <span className="text-[10px] text-red-500">-{product.discount}%</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
