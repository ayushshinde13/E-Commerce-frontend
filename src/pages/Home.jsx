import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Mail, CheckCircle2, Heart, MessageCircle } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { useToast } from '../hooks/useToast';

// Mock animated count-up component
function CountUpNumber({ value, duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = parseInt(value.replace(/\D/g, ''));
    const suffix = value.replace(/\d/g, '');
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / 40); // larger step
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration, isVisible]);

  const formatCount = () => {
    const suffix = value.replace(/\d/g, '');
    return count + suffix;
  };

  return <span ref={elementRef}>{formatCount()}</span>;
}

export function Home() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  // Newsletter state
  const [email, setEmail] = useState('');
  
  // Discover Tabs pagination states
  const [activeTab, setActiveTab] = useState('Trending');
  const [trendingLimit, setTrendingLimit] = useState(8);
  const [newLimit, setNewLimit] = useState(8);
  const [saleLimit, setSaleLimit] = useState(8);
  const [bestsellerLimit, setBestsellerLimit] = useState(8);

  // Countdown timer mockup
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 }; // Reset mock 24h
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      addToast('✓ Subscribed to newsletter', 'success');
      setEmail('');
    } else {
      addToast('Invalid email address', 'error');
    }
  };

  // Filter lists for Tab Discover Section
  const trendingProducts = products.filter((p) => p.tags && p.tags.includes('trending'));
  const newProducts = products.filter((p) => p.isNew);
  const saleProducts = products.filter((p) => p.discount > 0);
  const bestsellerProducts = products.filter((p) => p.tags && p.tags.includes('bestseller'));

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);

  // Bento category items counts
  const getCatCount = (cat) => products.filter((p) => p.category === cat).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="pb-6"
    >
      {/* SECTION A: HERO */}
      <section className="relative bg-stone-100/50 dark:bg-stone-950/20 py-16 md:py-24 overflow-hidden">
        {/* Subtle noise/linen overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#e7e5e4_1px,transparent_1px)] dark:bg-[radial-gradient(#292524_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid md:grid-cols-5 gap-12 items-center">
          {/* Left Text */}
          <div className="md:col-span-3 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-[10px] font-sans font-bold tracking-wider uppercase">
              <Sparkles className="w-3 h-3" />
              ✦ New Season — SS25
            </div>
            
            <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-tight">
              Wear Your <br />
              <span className="italic text-gradient">Story</span>
            </h1>

            <p className="font-sans text-stone-500 dark:text-stone-400 text-sm sm:text-base max-w-lg leading-relaxed">
              Explore meticulously crafted garments balancing architectural cuts with natural, high-performance fibers. A curated uniform designed to outlast seasons and speak volumes.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/products"
                className="py-3 px-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-sans font-bold text-xs tracking-widest uppercase shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
              >
                Shop Now
              </Link>
              <Link
                to="/products?tags=limited"
                className="py-3 px-8 rounded-full border-2 border-stone-900 dark:border-stone-100 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 text-stone-900 dark:text-stone-100 font-sans font-bold text-xs tracking-widest uppercase transition-all"
              >
                View Lookbook
              </Link>
            </div>
          </div>

          {/* Right Product Image */}
          <div className="md:col-span-2 relative aspect-[3/4] bg-stone-200 dark:bg-stone-850 rounded-2xl overflow-hidden shadow-2xl group">
            <img
              src="/product-hero.png"
              alt="SS25 editorial portrait jacket"
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Dark vignette gradient bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-left text-white">
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-amber-300">Outerwear SS25</span>
              <h3 className="text-base font-bold font-sans mt-0.5">Double-Breasted Wool Overcoat</h3>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: CATEGORY GRID (Asymmetric Bento) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-left">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight">
            Shop by Category
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 dark:text-stone-500 font-sans mt-1">
            Carefully structured shapes tailored for modern routines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
          {/* Tops (Large column block) */}
          <Link
            to="/products?category=Tops"
            className="md:col-span-3 h-[320px] relative rounded-2xl overflow-hidden group shadow-sm bg-stone-100 dark:bg-stone-950 border border-stone-150 dark:border-stone-850"
          >
            <img
              src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80"
              alt="Tops category"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-950/30 group-hover:bg-stone-950/20 transition-colors" />
            <div className="absolute bottom-6 left-6 text-white text-left">
              <h3 className="text-xl font-bold font-sans">Tops</h3>
              <p className="text-xs font-sans text-stone-200 mt-1">{getCatCount('Tops')} products</p>
            </div>
          </Link>

          {/* Bottoms (Large column block) */}
          <Link
            to="/products?category=Bottoms"
            className="md:col-span-3 h-[320px] relative rounded-2xl overflow-hidden group shadow-sm bg-stone-100 dark:bg-stone-950 border border-stone-150 dark:border-stone-850"
          >
            <img
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80"
              alt="Bottoms category"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-950/30 group-hover:bg-stone-950/20 transition-colors" />
            <div className="absolute bottom-6 left-6 text-white text-left">
              <h3 className="text-xl font-bold font-sans">Bottoms</h3>
              <p className="text-xs font-sans text-stone-200 mt-1">{getCatCount('Bottoms')} products</p>
            </div>
          </Link>

          {/* Outerwear (Grid Block) */}
          <Link
            to="/products?category=Outerwear"
            className="md:col-span-2 h-[260px] relative rounded-2xl overflow-hidden group shadow-sm bg-stone-100 dark:bg-stone-950 border border-stone-150 dark:border-stone-850"
          >
            <img
              src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80"
              alt="Outerwear category"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-950/35 group-hover:bg-stone-950/25 transition-colors" />
            <div className="absolute bottom-6 left-6 text-white text-left">
              <h3 className="text-lg font-bold font-sans">Outerwear</h3>
              <p className="text-xs font-sans text-stone-200 mt-1">{getCatCount('Outerwear')} products</p>
            </div>
          </Link>

          {/* Accessories (Grid Block) */}
          <Link
            to="/products?category=Accessories"
            className="md:col-span-2 h-[260px] relative rounded-2xl overflow-hidden group shadow-sm bg-stone-100 dark:bg-stone-950 border border-stone-150 dark:border-stone-850"
          >
            <img
              src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80"
              alt="Accessories category"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-950/35 group-hover:bg-stone-950/25 transition-colors" />
            <div className="absolute bottom-6 left-6 text-white text-left">
              <h3 className="text-lg font-bold font-sans">Accessories</h3>
              <p className="text-xs font-sans text-stone-200 mt-1">{getCatCount('Accessories')} products</p>
            </div>
          </Link>

          {/* Footwear (Grid Block) */}
          <Link
            to="/products?category=Footwear"
            className="md:col-span-2 h-[260px] relative rounded-2xl overflow-hidden group shadow-sm bg-stone-100 dark:bg-stone-950 border border-stone-150 dark:border-stone-850"
          >
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
              alt="Footwear category"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-950/35 group-hover:bg-stone-950/25 transition-colors" />
            <div className="absolute bottom-6 left-6 text-white text-left">
              <h3 className="text-lg font-bold font-sans">Footwear</h3>
              <p className="text-xs font-sans text-stone-200 mt-1">{getCatCount('Footwear')} products</p>
            </div>
          </Link>
        </div>
      </section>

      {/* SECTION C: FEATURED PRODUCTS */}
      <section className="bg-stone-100/30 dark:bg-stone-950/10 py-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight">
                Featured This Week
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 dark:text-stone-500 font-sans mt-1">
                Handpicked editorial pieces defining our aesthetic vision.
              </p>
            </div>
            <Link
              to="/products"
              className="text-xs font-sans font-bold tracking-widest text-stone-600 dark:text-stone-400 hover:text-amber-500 dark:hover:text-amber-400 flex items-center gap-1.5 uppercase"
            >
              View All (48) <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid desktop / scrollbar mobile */}
          <div className="flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:gap-6 no-scrollbar">
            {featuredProducts.map((p) => (
              <div key={p.id} className="w-[280px] flex-shrink-0 md:w-auto">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: STATS BAR */}
      <section className="bg-stone-900 dark:bg-stone-950 text-white py-12 text-center transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-1">
            <h4 className="text-3xl sm:text-4xl font-serif font-bold text-amber-500">
              <CountUpNumber value="48" />
            </h4>
            <p className="text-[10px] font-sans font-bold tracking-widest uppercase text-stone-400">Curated Styles</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-3xl sm:text-4xl font-serif font-bold text-amber-500">
              <CountUpNumber value="8" />
            </h4>
            <p className="text-[10px] font-sans font-bold tracking-widest uppercase text-stone-400">Premium Brands</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-3xl sm:text-4xl font-serif font-bold text-amber-500">
              <CountUpNumber value="12000+" />
            </h4>
            <p className="text-[10px] font-sans font-bold tracking-widest uppercase text-stone-400">Happy Customers</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-3xl sm:text-4xl font-serif font-bold text-amber-500">
              <CountUpNumber value="100%" />
            </h4>
            <p className="text-[10px] font-sans font-bold tracking-widest uppercase text-stone-400">Free Returns</p>
          </div>
        </div>
      </section>

      {/* SECTION E: PROMO COUNTER BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 py-16 text-white text-left">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400/20 via-transparent to-transparent opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid md:grid-cols-2 gap-12 items-center">
          
          {/* Headline & Countdown */}
          <div className="space-y-5">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
              Limited Time Welcome offer
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-tight">
              Get 20% Off Your <br />First Editorial Order
            </h2>
            <p className="text-xs sm:text-sm text-stone-100 font-sans leading-relaxed max-w-md">
              Register your email below. Receive a unique promo code plus private access to our seasonal capsule launches.
            </p>
            
            {/* Mock Countdown */}
            <div className="flex gap-4 items-center pt-2 text-stone-900 font-sans">
              <div className="bg-white/95 rounded-xl p-3 w-16 text-center shadow-lg">
                <span className="text-lg font-black block">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[8px] font-bold text-stone-500 uppercase tracking-wider block">Hours</span>
              </div>
              <span className="text-2xl text-white font-serif font-bold">:</span>
              <div className="bg-white/95 rounded-xl p-3 w-16 text-center shadow-lg">
                <span className="text-lg font-black block">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[8px] font-bold text-stone-500 uppercase tracking-wider block">Mins</span>
              </div>
              <span className="text-2xl text-white font-serif font-bold">:</span>
              <div className="bg-white/95 rounded-xl p-3 w-16 text-center shadow-lg">
                <span className="text-lg font-black block">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[8px] font-bold text-stone-500 uppercase tracking-wider block">Secs</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white/10 p-6 sm:p-8 rounded-2xl border border-white/20 backdrop-blur-md shadow-2xl flex flex-col gap-4">
            <h3 className="text-base font-bold font-sans">Join Maison Collective</h3>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your editorial email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl bg-white text-stone-900 border border-stone-250 py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  required
                />
                <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4.5 h-4.5" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-stone-950 hover:bg-stone-900 text-white font-sans font-bold text-xs tracking-widest uppercase transition-all shadow-md active:scale-98"
              >
                Claim Coupon code
              </button>
            </form>
            <p className="text-[10px] text-stone-200 text-center font-sans">
              By subscribing you agree to our privacy clauses. Unsubscribe anytime.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION F: TAB DISCOVER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-left">
        <div className="text-center mb-10 max-w-lg mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight">
            Discover
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 dark:text-stone-550 font-sans mt-1">
            Browse through active filter states instantly to see the best from MAISON.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center border-b border-stone-200 dark:border-stone-850 mb-8 font-sans text-xs font-bold tracking-widest uppercase">
          {['Trending', 'New Arrivals', 'On Sale', 'Bestsellers'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-4 border-b-2 transition-all relative ${
                activeTab === tab
                  ? 'border-amber-500 text-amber-500 dark:text-amber-400'
                  : 'border-transparent text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'Trending' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {trendingProducts.slice(0, trendingLimit).map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {trendingLimit < trendingProducts.length && (
                    <div className="flex justify-center pt-4">
                      <button
                        onClick={() => setTrendingLimit((prev) => prev + 4)}
                        className="py-3 px-8 rounded-full border border-stone-300 dark:border-stone-800 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 text-stone-800 dark:text-stone-300 font-sans font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'New Arrivals' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {newProducts.slice(0, newLimit).map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {newLimit < newProducts.length && (
                    <div className="flex justify-center pt-4">
                      <button
                        onClick={() => setNewLimit((prev) => prev + 4)}
                        className="py-3 px-8 rounded-full border border-stone-300 dark:border-stone-800 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 text-stone-800 dark:text-stone-300 font-sans font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'On Sale' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {saleProducts.slice(0, saleLimit).map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {saleLimit < saleProducts.length && (
                    <div className="flex justify-center pt-4">
                      <button
                        onClick={() => setSaleLimit((prev) => prev + 4)}
                        className="py-3 px-8 rounded-full border border-stone-300 dark:border-stone-800 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 text-stone-800 dark:text-stone-300 font-sans font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'Bestsellers' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {bestsellerProducts.slice(0, bestsellerLimit).map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {bestsellerLimit < bestsellerProducts.length && (
                    <div className="flex justify-center pt-4">
                      <button
                        onClick={() => setBestsellerLimit((prev) => prev + 4)}
                        className="py-3 px-8 rounded-full border border-stone-300 dark:border-stone-800 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-50 dark:hover:text-stone-900 text-stone-800 dark:text-stone-300 font-sans font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION G: BRAND MARQUEE STRIP */}
      <section className="bg-white dark:bg-stone-900 border-y border-stone-150 dark:border-stone-850 py-10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <span className="text-[10px] font-sans font-bold tracking-widest text-stone-400 uppercase">Our Editorial Brands</span>
        </div>
        
        {/* Scrolling marquee */}
        <div className="flex w-full select-none overflow-hidden relative">
          <div className="flex animate-marquee gap-8 whitespace-nowrap py-1">
            {/* Array of brand logos pills duplicated for continuous loop */}
            {[
              'Everlane', 'COS', 'Toteme', 'Buck Mason', 'Reigning Champ', 'Cuyana', 'Arket', 'Lemaire',
              'Everlane', 'COS', 'Toteme', 'Buck Mason', 'Reigning Champ', 'Cuyana', 'Arket', 'Lemaire'
            ].map((brand, i) => (
              <button
                key={i}
                onClick={() => navigate(`/products?brand=${encodeURIComponent(brand)}`)}
                className="text-stone-900 dark:text-stone-150 font-serif italic text-lg sm:text-2xl px-6 py-2 border border-stone-250 dark:border-stone-800 rounded-full hover:border-amber-500 dark:hover:border-amber-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors shadow-xs"
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H: EDITORIAL TEXT BLOCK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-left grid md:grid-cols-2 gap-16 items-center">
        {/* Editorial Image left */}
        <div className="relative aspect-[4/5] bg-stone-100 rounded-2xl overflow-hidden shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80"
            alt="Craftsmanship close up"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Copy right */}
        <div className="space-y-6">
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500 block">
            Maison Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-tight">
            The Art of Dressing Well
          </h2>
          <div className="space-y-4 font-sans text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
            <p>
              We believe garments are architectural structures that envelop the body. Every stitch is a deliberate choice, every hem is calculated to fall at the perfect nexus of comfort and form.
            </p>
            <p>
              By selecting only long-staple organic cottons, virgin merino wools, and raw linen yarns, we construct apparel that softens with age, honoring the wearer's physical history while ensuring a minimal footprints on the soil.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-stone-950 dark:text-stone-50 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
            >
              Read the Journal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION I: TESTIMONIALS */}
      <section className="bg-stone-100/30 dark:bg-stone-950/10 py-16 sm:py-24 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight">
              Verified Critiques
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 dark:text-stone-500 font-sans mt-1">
              Words from our global collective of intentional dressing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white dark:bg-stone-900/60 p-6 rounded-2xl border border-stone-100 dark:border-stone-850 shadow-xs space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-lg">★</span>
                ))}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-300 font-sans italic">
                "The structural integrity of the Merino Crew Tee is unmatched. Five washes in and the neck ribbing remains perfectly crisp. A true staple."
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=80"
                  alt="Customer avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs font-bold text-stone-800 dark:text-stone-250 flex items-center gap-1 font-sans">
                    Elena Rostova
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500 fill-green-500/10" />
                  </h4>
                  <p className="text-[10px] text-stone-400">Verified Purchase · Merino Crew Tee</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white dark:bg-stone-900/60 p-6 rounded-2xl border border-stone-100 dark:border-stone-850 shadow-xs space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-lg">★</span>
                ))}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-300 font-sans italic">
                "Linen shirts are usually scratchy, but COS's blend feels like butter on the skin. Sizing is true and boxy. I bought three."
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80"
                  alt="Customer avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs font-bold text-stone-800 dark:text-stone-250 flex items-center gap-1 font-sans">
                    David K.
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500 fill-green-500/10" />
                  </h4>
                  <p className="text-[10px] text-stone-400">Verified Purchase · Linen Button-Down</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white dark:bg-stone-900/60 p-6 rounded-2xl border border-stone-100 dark:border-stone-850 shadow-xs space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-lg">★</span>
                ))}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-300 font-sans italic">
                "The Trench Coat is heavy, water-repellent, and gathers compliments everywhere. Worth every penny of investment. Premium tailoring."
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&q=80"
                  alt="Customer avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs font-bold text-stone-800 dark:text-stone-250 flex items-center gap-1 font-sans">
                    Marcella T.
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500 fill-green-500/10" />
                  </h4>
                  <p className="text-[10px] text-stone-400">Verified Purchase · Trench Coat</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION J: INSTAGRAM GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="mb-10">
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
            Instagram Feed
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 dark:text-stone-50 tracking-tight mt-1">
            Follow @maisonstore
          </h2>
        </div>

        {/* 6 image grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {[
            { img: "photo-1521572267360-ee0c2909d518", likes: 324, comments: 45 },
            { img: "photo-1544022613-e87ca75a784a", likes: 589, comments: 62 },
            { img: "photo-1539571696357-5a69c17a67c6", likes: 812, comments: 104 },
            { img: "photo-1549298916-b41d501d3772", likes: 451, comments: 38 },
            { img: "photo-1584917865442-de89df76afd3", likes: 730, comments: 79 },
            { img: "photo-1618354691373-d851c5c3a990", likes: 622, comments: 55 }
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative aspect-square bg-stone-100 rounded-xl overflow-hidden shadow-xs group cursor-pointer"
            >
              <img
                src={`https://images.unsplash.com/photo-${item.img}?w=500&q=80`}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover Stats overlay */}
              <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-center justify-center gap-4 text-white text-xs font-bold font-sans">
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4 fill-white" />
                  {item.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-white" />
                  {item.comments}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </motion.div>
  );
}
