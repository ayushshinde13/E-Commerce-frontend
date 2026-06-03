import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, ShoppingBag, ChevronLeft, ChevronRight, Check, CheckCircle2, ShieldCheck, RefreshCcw, Truck, HelpCircle, X } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { useToast } from '../hooks/useToast';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToast } = useToast();

  // Find product
  const product = useMemo(() => {
    return products.find((p) => p.id === id) || products[0];
  }, [id]);

  // Gallery states
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: 'center center', transform: 'scale(1)' });
  const [activeTab, setActiveTab] = useState('reviews'); // 'reviews' or 'related'

  // Options states
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Black');
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || 'M'); // default to 'M' or third size
  const [quantity, setQuantity] = useState(1);
  const [addedButtonState, setAddedButtonState] = useState(false);

  // Modal size guide state
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Accordion open states
  const [openAccordions, setOpenAccordions] = useState({
    desc: true,
    material: false,
    shipping: false
  });

  // Track Helpful votes
  const [helpfulVotes, setHelpfulVotes] = useState({});

  // Reset state on ID change
  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedColor(product.colors[0] || 'Black');
    setSelectedSize(product.sizes[2] || 'M');
    setQuantity(1);
    setAddedButtonState(false);
  }, [id, product]);

  // 1. RECENTLY VIEWED (localStorage)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('maison_recently_viewed');
      let list = stored ? JSON.parse(stored) : [];
      // Filter out existing and keep last 8
      list = [product.id, ...list.filter((x) => x !== product.id)].slice(0, 8);
      localStorage.setItem('maison_recently_viewed', JSON.stringify(list));
    } catch (e) {
      console.error('Error managing recently viewed history', e);
    }
  }, [product.id]);

  const recentlyViewedProducts = useMemo(() => {
    try {
      const stored = localStorage.getItem('maison_recently_viewed');
      if (!stored) return [];
      const ids = JSON.parse(stored).filter((x) => x !== product.id); // exclude current
      return products.filter((p) => ids.includes(p.id)).slice(0, 4); // show up to 4
    } catch (e) {
      return [];
    }
  }, [product.id]);

  // Keyboard navigation for image thumbnails
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setActiveImgIdx((prev) => (prev === 0 ? 3 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveImgIdx((prev) => (prev === 3 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - window.scrollX - left) / width) * 100;
    const y = ((e.pageY - window.scrollY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.08)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center center',
      transform: 'scale(1)'
    });
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedButtonState(true);
    setTimeout(() => {
      setAddedButtonState(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/cart');
  };

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleHelpfulClick = (idx, type) => {
    const key = `${product.id}-review-${idx}`;
    if (helpfulVotes[key]) return; // vote once
    setHelpfulVotes((prev) => ({ ...prev, [key]: type }));
  };

  // Related products based on category
  const relatedProducts = useMemo(() => {
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  // Wishlist check
  const favorited = isWishlisted(product.id);

  // Stock status
  const stockText = () => {
    if (!product.inStock) return <span className="text-red-500 font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" />Out of Stock</span>;
    if (product.stockCount <= 5) return <span className="text-orange-500 font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />Only {product.stockCount} left!</span>;
    return <span className="text-green-600 font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" />In Stock</span>;
  };

  // Mock Reviews list
  const mockReviews = [
    { name: 'Marcus Sterling', rating: 5, date: 'May 14, 2026', body: 'The construction on this piece is exemplary. You can feel the weight of the fabric immediately. The fit is boxy but calculated.' },
    { name: 'Sarah L.', rating: 4, date: 'April 28, 2026', body: 'Extremely soft wool. I was worried it might itch, but it is super comfortable. Keep in mind it runs slightly large.' },
    { name: 'Koji U.', rating: 5, date: 'March 19, 2026', body: 'Beautiful minimalist silhouette. Arrived in paper-wrapped luxury boxes. Excellent attention to details.' },
    { name: 'Emma Watson', rating: 5, date: 'Feb 05, 2026', body: 'Perfect drape. Looks clean tucked in or left loose. Def worth the investment.' },
    { name: 'Arthur Pendelton', rating: 4, date: 'Jan 12, 2026', body: 'Stitching is flawless. Great color representation. Takes about a week to wear in, but fits like a glove now.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-left">
      
      {/* Breadcrumb */}
      <nav className="text-xs text-stone-400 font-sans mb-6 flex items-center gap-1.5 font-bold uppercase tracking-wider">
        <Link to="/" className="hover:text-stone-700">Home</Link>
        <span>&gt;</span>
        <Link to="/products" className="hover:text-stone-700">Products</Link>
        <span>&gt;</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-stone-700">{product.category}</Link>
        <span>&gt;</span>
        <span className="text-stone-700 truncate">{product.name}</span>
      </nav>

      {/* Main product columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* LEFT COLUMN: Gallery */}
        <div className="space-y-4">
          
          {/* Main Display Image */}
          <div
            className="relative aspect-[3/4] bg-stone-100 dark:bg-stone-950 rounded-2xl overflow-hidden shadow-sm group border border-stone-150 dark:border-stone-850 cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Arrows */}
            <button
              onClick={() => setActiveImgIdx((prev) => (prev === 0 ? 3 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full glassmorphism text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white border border-stone-250/30 z-10 hover:scale-105 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => setActiveImgIdx((prev) => (prev === 3 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full glassmorphism text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white border border-stone-250/30 z-10 hover:scale-105 transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Scale-zoomed image */}
            <motion.img
              src={product.images[activeImgIdx]}
              alt={product.name}
              style={zoomStyle}
              className="w-full h-full object-cover transition-transform duration-75 ease-out"
            />

            {/* Counter pill */}
            <span className="absolute bottom-4 right-4 bg-stone-900/65 text-white font-sans text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
              {activeImgIdx + 1} / 4
            </span>
          </div>

          {/* Thumbnail Strip */}
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIdx(idx)}
                className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 bg-stone-100 dark:bg-stone-950 transition-all hover:scale-102 ${
                  activeImgIdx === idx
                    ? 'border-amber-500 shadow-md ring-1 ring-amber-500'
                    : 'border-transparent'
                }`}
              >
                <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Info panel */}
        <div className="space-y-6">
          <div>
            {/* Brand */}
            <span className="text-[10px] font-sans font-bold text-amber-600 dark:text-amber-500 uppercase tracking-widest block mb-1">
              {product.brand}
            </span>
            {/* Title */}
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-tight">
              {product.name}
            </h1>

            {/* Rating Anchor & verified label */}
            <div className="flex items-center gap-2 mt-2.5 text-xs">
              <a href="#reviews" className="flex items-center gap-1 font-semibold text-stone-700 dark:text-stone-300 hover:text-amber-500 transition-colors">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(product.rating) ? 'fill-current' : 'text-stone-250'}`} />
                  ))}
                </div>
                <span>{product.rating}</span>
                <span className="text-stone-400">({product.reviewCount} reviews)</span>
              </a>
              <span className="text-stone-300 dark:text-stone-800">|</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-green-600 font-sans font-bold bg-green-500/5 px-2 py-0.5 rounded">
                <CheckCircle2 className="w-3 h-3 text-green-500" />
                Verified Purchases
              </span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="py-4 border-y border-stone-150 dark:border-stone-850 flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-black text-stone-950 dark:text-stone-50">
                ${product.price}
              </span>
              {product.discount > 0 && (
                <>
                  <span className="text-base text-stone-400 line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full shadow-sm">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock indicator */}
            <div className="text-xs font-semibold">{stockText()}</div>
          </div>

          {/* Select Options */}
          <div className="space-y-4">
            
            {/* A. Colors */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-stone-500">Color: <strong className="text-stone-900 dark:text-stone-100">{selectedColor}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                {product.colors.map((col) => {
                  const hex = product.colorHex[col];
                  const active = selectedColor === col;
                  return (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`w-8 h-8 rounded-full border shadow-sm flex items-center justify-center relative transition-all ${
                        active ? 'ring-2 ring-amber-500 scale-105' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: hex }}
                      title={col}
                    >
                      {col === 'White' && <span className="absolute inset-0 rounded-full border border-stone-250" />}
                      {active && <span className={`w-1.5 h-1.5 rounded-full ${col === 'White' ? 'bg-stone-900' : 'bg-white'}`} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B. Sizes */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-stone-500">Size: <strong className="text-stone-900 dark:text-stone-100">{selectedSize}</strong></span>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-stone-500 hover:text-amber-500 hover:underline font-bold"
                >
                  Size Guide →
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`h-10 px-4 rounded-md border text-xs font-bold flex items-center justify-center transition-all ${
                        active
                          ? 'bg-stone-900 border-stone-900 text-white dark:bg-white dark:text-stone-900'
                          : 'border-stone-200 dark:border-stone-850 text-stone-600 dark:text-stone-300 hover:border-stone-300'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* C. Quantity Stepper */}
            <div className="space-y-2">
              <span className="text-xs text-stone-500 font-semibold block">Quantity</span>
              <div className="flex items-center w-28 border border-stone-250 dark:border-stone-800 rounded-full px-2.5 py-1.5 bg-stone-50 dark:bg-stone-950 shadow-xs">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1 rounded-full text-stone-500 hover:text-stone-700 dark:hover:text-stone-300"
                  aria-label="Decrease quantity"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold w-10 text-center text-stone-800 dark:text-stone-200 font-sans">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stockCount || 10, q + 1))}
                  className="p-1 rounded-full text-stone-500 hover:text-stone-700 dark:hover:text-stone-300"
                  aria-label="Increase quantity"
                  disabled={!product.inStock || quantity >= product.stockCount}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Action triggers */}
          <div className="flex flex-col sm:flex-row gap-3.5 pt-4">
            
            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-grow py-3.5 px-6 rounded-full font-sans font-bold text-xs tracking-widest uppercase transition-all shadow-md active:scale-98 ${
                !product.inStock
                  ? 'bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-850 text-stone-400 dark:text-stone-600 cursor-not-allowed shadow-none'
                  : addedButtonState
                  ? 'bg-green-600 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white hover:shadow-lg hover:scale-[1.01]'
              }`}
            >
              {addedButtonState ? '✓ Added!' : 'Add to Cart'}
            </button>

            {/* Add to Wishlist Toggle */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-3.5 rounded-full border transition-colors flex items-center justify-center hover:scale-105 active:scale-95 ${
                favorited
                  ? 'border-pink-300 bg-pink-50 text-pink-600 dark:border-pink-950/20 dark:bg-pink-950/10'
                  : 'border-stone-250 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-850'
              }`}
              aria-label="Toggle Wishlist"
            >
              <Heart className={`w-5 h-5 ${favorited ? 'fill-pink-500 text-pink-500' : ''}`} />
            </button>

            {/* Buy Now (Direct Checkout) */}
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="py-3.5 px-6 rounded-full border-2 border-stone-900 dark:border-stone-100 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 text-stone-900 dark:text-stone-150 font-sans font-bold text-xs tracking-widest uppercase transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Buy Now →
            </button>

          </div>

          {/* ACCORDION INFO SECTION */}
          <div className="border-t border-stone-200 dark:border-stone-800 pt-4 space-y-4">
            
            {/* 1. Description */}
            <div className="border-b border-stone-100 dark:border-stone-850 pb-3">
              <button
                onClick={() => toggleAccordion('desc')}
                className="w-full flex justify-between items-center text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-widest"
              >
                Description
                <span className="text-stone-400">{openAccordions.desc ? '−' : '+'}</span>
              </button>
              
              <AnimatePresence initial={false}>
                {openAccordions.desc && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden font-sans text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-2.5 leading-relaxed"
                  >
                    {product.description}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Material & Care */}
            <div className="border-b border-stone-100 dark:border-stone-850 pb-3">
              <button
                onClick={() => toggleAccordion('material')}
                className="w-full flex justify-between items-center text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-widest"
              >
                Material & Care
                <span className="text-stone-400">{openAccordions.material ? '−' : '+'}</span>
              </button>
              
              <AnimatePresence initial={false}>
                {openAccordions.material && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden font-sans text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-2.5 leading-relaxed space-y-2"
                  >
                    <p><strong>Material:</strong> {product.material}</p>
                    <p><strong>Care:</strong> {product.care}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Shipping & Returns */}
            <div className="border-b border-stone-150 dark:border-stone-850 pb-3">
              <button
                onClick={() => toggleAccordion('shipping')}
                className="w-full flex justify-between items-center text-xs font-bold text-stone-900 dark:text-stone-100 uppercase tracking-widest"
              >
                Shipping & Returns
                <span className="text-stone-400">{openAccordions.shipping ? '−' : '+'}</span>
              </button>
              
              <AnimatePresence initial={false}>
                {openAccordions.shipping && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden font-sans text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-2.5 leading-relaxed space-y-1.5"
                  >
                    <p>🚚 <strong>Free Shipping:</strong> Automatically applied to orders over $100.</p>
                    <p>↩ <strong>Free Returns:</strong> Returns are accepted within 30 days of delivery in pristine condition.</p>
                    <p>🔒 <strong>Warranty:</strong> Safe and securely encrypted checkout servers protect all details.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Trust Badges grid */}
          <div className="grid grid-cols-3 gap-3 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 bg-stone-50/50 dark:bg-stone-950/20 text-stone-500 dark:text-stone-400">
            <div className="flex flex-col items-center text-center gap-1.5">
              <Truck className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold font-sans uppercase">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5 border-x border-stone-200 dark:border-stone-800">
              <RefreshCcw className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold font-sans uppercase">30-Day Returns</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] font-bold font-sans uppercase">Secure checkout</span>
            </div>
          </div>

        </div>

      </div>

      {/* REVIEWS TAB + RELATED TAB */}
      <section className="mt-16 sm:mt-24 border-t border-stone-200 dark:border-stone-850 pt-10" id="reviews">
        
        {/* Tab Headers */}
        <div className="flex gap-8 border-b border-stone-150 dark:border-stone-850 mb-8 font-sans text-sm font-bold tracking-widest uppercase">
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 border-b-2 transition-colors relative ${activeTab === 'reviews' ? 'border-amber-500 text-amber-500' : 'border-transparent text-stone-400 hover:text-stone-850'}`}
          >
            Reviews ({product.reviewCount})
          </button>
          <button
            onClick={() => setActiveTab('related')}
            className={`pb-4 border-b-2 transition-colors relative ${activeTab === 'related' ? 'border-amber-500 text-amber-500' : 'border-transparent text-stone-400 hover:text-stone-850'}`}
          >
            Related Products
          </button>
        </div>

        {/* Tab contents */}
        <div>
          <AnimatePresence mode="wait">
            {activeTab === 'reviews' ? (
              <motion.div
                key="reviews-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid md:grid-cols-3 gap-10 items-start"
              >
                
                {/* Metric Summary left */}
                <div className="bg-stone-50 dark:bg-stone-900/40 p-6 rounded-2xl border border-stone-150 dark:border-stone-850 space-y-4">
                  <div>
                    <span className="text-3xl font-black text-stone-900 dark:text-white">
                      {product.rating}
                    </span>
                    <span className="text-sm font-bold text-stone-400 ml-1">/ 5</span>
                  </div>
                  
                  {/* Rating Stars */}
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-stone-250'}`} />
                    ))}
                  </div>
                  
                  <span className="text-xs text-stone-450 dark:text-stone-550 block font-semibold">
                    Based on {product.reviewCount} customer reviews
                  </span>

                  {/* Star Distribution bars */}
                  <div className="space-y-2 pt-2 text-xs font-semibold text-stone-600 dark:text-stone-400">
                    {[
                      { star: 5, pct: '74%' },
                      { star: 4, pct: '18%' },
                      { star: 3, pct: '5%' },
                      { star: 2, pct: '2%' },
                      { star: 1, pct: '1%' }
                    ].map((row) => (
                      <div key={row.star} className="flex items-center gap-3">
                        <span className="w-3 text-right">{row.star}★</span>
                        <div className="flex-grow h-2 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: row.pct }} />
                        </div>
                        <span className="w-8 text-right text-stone-400">{row.pct}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-4 py-3 border border-stone-250 dark:border-stone-800 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 transition-colors font-sans font-bold text-xs uppercase rounded-full shadow-xs">
                    Write a Critique
                  </button>
                </div>

                {/* Review listings right */}
                <div className="md:col-span-2 space-y-6">
                  {mockReviews.map((rev, idx) => {
                    const voteKey = `${product.id}-review-${idx}`;
                    const voted = helpfulVotes[voteKey];
                    return (
                      <div key={idx} className="pb-6 border-b border-stone-150 dark:border-stone-850 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-bold text-stone-950 dark:text-stone-100 flex items-center gap-1.5 font-sans">
                              {rev.name}
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-500 fill-green-500/10" />
                              <span className="text-[9px] text-green-600 font-bold uppercase tracking-wider bg-green-500/5 px-1.5 py-0.5 rounded font-sans">Verified</span>
                            </h4>
                            <div className="flex text-amber-400 mt-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-stone-250'}`} />
                              ))}
                            </div>
                          </div>
                          <span className="text-[10px] text-stone-400 font-medium font-sans">{rev.date}</span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-300 font-sans">
                          {rev.body}
                        </p>
                        
                        {/* Vote trigger */}
                        <div className="flex items-center gap-3 pt-1 text-[11px] font-bold text-stone-400 font-sans">
                          <span>Helpful?</span>
                          <button
                            onClick={() => handleHelpfulClick(idx, 'yes')}
                            className={`hover:text-amber-500 transition-colors flex items-center gap-0.5 ${voted === 'yes' ? 'text-green-600 font-bold' : ''}`}
                            disabled={!!voted}
                          >
                            Yes {voted === 'yes' ? '(1)' : '(0)'}
                          </button>
                          <span>/</span>
                          <button
                            onClick={() => handleHelpfulClick(idx, 'no')}
                            className={`hover:text-amber-500 transition-colors flex items-center gap-0.5 ${voted === 'no' ? 'text-red-500 font-bold' : ''}`}
                            disabled={!!voted}
                          >
                            No {voted === 'no' ? '(1)' : '(0)'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="related-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* RECENTLY VIEWED (Tracks last 8 products) */}
      {recentlyViewedProducts.length > 0 && (
        <section className="mt-16 sm:mt-24 border-t border-stone-200 dark:border-stone-850 pt-10 text-left">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight mb-8">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recentlyViewedProducts.map((p) => (
              <ProductCard key={p.id} product={p} showQuickAdd={false} />
            ))}
          </div>
        </section>
      )}

      {/* SIZE CHART DUMMY MODAL */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4"
            >
              {/* Modal Container */}
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-2xl p-6 shadow-2xl space-y-4 relative text-left"
              >
                <button
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="font-serif text-lg font-bold text-stone-950 dark:text-stone-50 pb-2 border-b border-stone-150">
                  Maison Sizing Matrix
                </h3>
                <p className="text-xs text-stone-450 leading-relaxed font-sans">
                  Sizing varies slightly based on cut profiles. Measurements are taken directly on the garments laid flat.
                </p>

                {/* Sizes Table */}
                <table className="w-full text-left text-xs font-sans border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-450 uppercase font-bold tracking-wider">
                      <th className="py-2.5">Size</th>
                      <th className="py-2.5">Chest (in)</th>
                      <th className="py-2.5">Waist (in)</th>
                      <th className="py-2.5">Sleeve (in)</th>
                    </tr>
                  </thead>
                  <tbody className="text-stone-700 dark:text-stone-300 font-semibold">
                    <tr className="border-b border-stone-100 dark:border-stone-800">
                      <td className="py-2.5">XS</td>
                      <td className="py-2.5">34-36</td>
                      <td className="py-2.5">28-30</td>
                      <td className="py-2.5">31.5</td>
                    </tr>
                    <tr className="border-b border-stone-100 dark:border-stone-800">
                      <td className="py-2.5">S</td>
                      <td className="py-2.5">36-38</td>
                      <td className="py-2.5">30-32</td>
                      <td className="py-2.5">32.5</td>
                    </tr>
                    <tr className="border-b border-stone-100 dark:border-stone-800">
                      <td className="py-2.5">M</td>
                      <td className="py-2.5">38-40</td>
                      <td className="py-2.5">32-34</td>
                      <td className="py-2.5">33.5</td>
                    </tr>
                    <tr className="border-b border-stone-100 dark:border-stone-800">
                      <td className="py-2.5">L</td>
                      <td className="py-2.5">40-42</td>
                      <td className="py-2.5">34-36</td>
                      <td className="py-2.5">34.5</td>
                    </tr>
                    <tr>
                      <td className="py-2.5">XL</td>
                      <td className="py-2.5">42-44</td>
                      <td className="py-2.5">36-38</td>
                      <td className="py-2.5">35.5</td>
                    </tr>
                  </tbody>
                </table>

                <div className="pt-2 text-[10px] text-stone-400 font-semibold leading-relaxed">
                  💡 <strong>Styling Tip:</strong> If you prefer a loose, relaxed fit, size up. For structured, tailoring alignments, select your default chest measurements.
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
