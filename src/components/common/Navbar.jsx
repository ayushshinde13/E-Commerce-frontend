import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Sun, Moon, Menu, X, ArrowRight, TrendingUp } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { useSearch } from '../../hooks/useSearch';
import { CartDrawer } from '../cart/CartDrawer';

export function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const {
    query,
    setQuery,
    results,
    isSearchOpen,
    setIsSearchOpen,
    recentSearches,
    addRecentSearch,
    clearRecentSearches
  } = useSearch();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  
  // Theme switcher state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('maison_theme') || 'light';
  });

  const navigate = useNavigate();
  const location = useLocation();

  // Handle Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync theme to DOM
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('maison_theme', theme);
  }, [theme]);

  // Close menus on page navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname, setIsSearchOpen]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query);
      setIsSearchOpen(false);
      navigate(`/products?search=${encodeURIComponent(query)}`);
    }
  };

  const handleRecentSearchClick = (term) => {
    setQuery(term);
    addRecentSearch(term);
    setIsSearchOpen(false);
    navigate(`/products?search=${encodeURIComponent(term)}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 dark:bg-stone-900/90 shadow-sm border-b border-stone-100 dark:border-stone-850 backdrop-blur-md py-3'
            : 'bg-white dark:bg-stone-900 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Brand Logo & Wordmark */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="/shopease-logo.png"
              alt="ShopEase logo"
              className="w-7 h-7 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-serif italic font-bold text-lg tracking-widest text-stone-950 dark:text-stone-50">
              MAISON
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-sans font-bold tracking-widest uppercase">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors duration-200 hover:text-amber-500 ${
                  isActive ? 'text-amber-500' : 'text-stone-600 dark:text-stone-300'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `transition-colors duration-200 hover:text-amber-500 ${
                  isActive ? 'text-amber-500' : 'text-stone-600 dark:text-stone-300'
                }`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/products?tags=sale"
              className={({ isActive }) =>
                `transition-colors duration-200 hover:text-red-500 flex items-center gap-1.5 ${
                  isActive ? 'text-red-500' : 'text-stone-600 dark:text-stone-300'
                }`
              }
            >
              Sale
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
            </NavLink>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3.5 text-stone-600 dark:text-stone-300">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-850 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              aria-label="Open search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-850 hover:text-stone-900 dark:hover:text-stone-100 transition-colors relative"
              aria-label="Open wishlist"
            >
              <Heart className="w-4.5 h-4.5" />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-pink-500 text-white font-sans text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-850 hover:text-stone-900 dark:hover:text-stone-100 transition-colors relative"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-white font-sans text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* User Icon (UI Only) */}
            <button
              className="hidden sm:inline-block p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-850 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              aria-label="Account profile"
            >
              <User className="w-4.5 h-4.5" />
            </button>

            {/* Theme switcher */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-850 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-850 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Spacing to compensate fixed navbar */}
      <div className="h-[73px] bg-white dark:bg-stone-900" />

      {/* Cart Drawer sliding pane */}
      <CartDrawer isOpen={isCartDrawerOpen} onClose={() => setIsCartDrawerOpen(false)} />

      {/* Search Overlay Panel */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex flex-col justify-start p-4 sm:p-10 pt-20"
          >
            <div className="max-w-3xl w-full mx-auto relative flex flex-col gap-6">
              {/* Close button */}
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute -top-12 right-0 p-2 text-stone-400 hover:text-white transition-colors"
                aria-label="Close search overlay"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Form Search Bar */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search for clothes, bags, materials..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full text-lg sm:text-2xl font-serif bg-transparent border-b-2 border-stone-800 focus:border-amber-500 py-3 text-white focus:outline-none placeholder-stone-600 transition-colors"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-500 transition-colors"
                >
                  <ArrowRight className="w-6 h-6" />
                </button>
              </form>

              {/* Recent & Suggestions panel */}
              <div className="grid md:grid-cols-3 gap-8 text-white mt-4">
                
                {/* Left: Recent Searches */}
                <div className="md:col-span-1 space-y-3">
                  <h3 className="text-xs font-sans tracking-widest font-bold text-stone-500 uppercase">
                    Recent Searches
                  </h3>
                  {recentSearches.length === 0 ? (
                    <p className="text-xs text-stone-600 font-sans">No recent searches</p>
                  ) : (
                    <ul className="space-y-2">
                      {recentSearches.map((term) => (
                        <li key={term}>
                          <button
                            type="button"
                            onClick={() => handleRecentSearchClick(term)}
                            className="text-sm text-stone-400 hover:text-amber-400 font-sans flex items-center gap-2 transition-colors text-left"
                          >
                            <TrendingUp className="w-3 h-3 text-stone-600" />
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Right: Live query matches */}
                <div className="md:col-span-2 space-y-3">
                  <h3 className="text-xs font-sans tracking-widest font-bold text-stone-500 uppercase">
                    {query ? 'Search Results' : 'Trending Tags'}
                  </h3>
                  
                  {!query ? (
                    <div className="flex flex-wrap gap-2">
                      {['New Season', 'Outerwear', 'COS', 'Toteme', 'Sale', 'Silk'].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            setQuery(tag);
                            navigate(`/products?search=${encodeURIComponent(tag)}`);
                            setIsSearchOpen(false);
                          }}
                          className="text-xs px-3 py-1.5 rounded-full bg-stone-900 border border-stone-800 text-stone-300 hover:text-amber-400 hover:border-amber-400 transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3.5 max-h-[50vh] overflow-y-auto pr-2">
                      {results.length === 0 ? (
                        <p className="text-sm text-stone-600 font-sans">No products match your search.</p>
                      ) : (
                        results.slice(0, 5).map((prod) => (
                          <Link
                            key={prod.id}
                            to={`/products/${prod.id}`}
                            onClick={() => {
                              addRecentSearch(query);
                              setIsSearchOpen(false);
                            }}
                            className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-stone-900/50 transition-colors group"
                          >
                            <img
                              src={prod.images[0]}
                              alt={prod.name}
                              className="w-12 h-16 object-cover rounded bg-stone-950 flex-shrink-0"
                            />
                            <div className="min-w-0 flex-grow">
                              <span className="text-[9px] font-sans font-bold text-amber-500 uppercase tracking-widest block">
                                {prod.brand}
                              </span>
                              <h4 className="text-xs font-bold font-sans text-stone-100 group-hover:text-amber-400 transition-colors truncate">
                                {prod.name}
                              </h4>
                              <span className="text-[10px] text-stone-400 font-bold font-sans mt-0.5 block">
                                ${prod.price}
                              </span>
                            </div>
                          </Link>
                        ))
                      )}
                      {results.length > 5 && (
                        <button
                          onClick={() => {
                            addRecentSearch(query);
                            setIsSearchOpen(false);
                            navigate(`/products?search=${encodeURIComponent(query)}`);
                          }}
                          className="text-xs text-amber-500 font-bold font-sans hover:underline flex items-center gap-1.5 pt-2"
                        >
                          View all {results.length} results <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-stone-950/30 backdrop-blur-xs md:hidden"
            />
            {/* Menu Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-[280px] bg-white dark:bg-stone-900 shadow-xl flex flex-col p-6 md:hidden"
            >
              <div className="flex justify-between items-center pb-6 border-b border-stone-100 dark:border-stone-850">
                <Link to="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <img src="/shopease-logo.png" alt="ShopEase logo" className="w-6 h-6 object-contain" />
                  <span className="font-serif italic font-bold text-sm tracking-widest text-stone-950 dark:text-stone-50">
                    MAISON
                  </span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="flex flex-col gap-5 text-sm font-sans font-bold tracking-widest uppercase py-8">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-stone-850 dark:text-stone-100 hover:text-amber-500 transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-stone-850 dark:text-stone-100 hover:text-amber-500 transition-colors"
                >
                  All Products
                </Link>
                <Link
                  to="/products?tags=sale"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-red-500 hover:text-red-600 transition-colors flex items-center gap-1.5"
                >
                  On Sale
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 inline-block" />
                </Link>
              </nav>

              {/* Quick Category links */}
              <div className="mt-auto pt-6 border-t border-stone-100 dark:border-stone-850">
                <span className="text-[10px] font-sans font-bold tracking-widest text-stone-400 dark:text-stone-500 uppercase block mb-3">
                  Shop Categories
                </span>
                <div className="flex flex-col gap-2.5 text-xs font-sans font-semibold text-stone-600 dark:text-stone-300">
                  {['Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Footwear'].map((cat) => (
                    <Link
                      key={cat}
                      to={`/products?category=${cat}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="hover:text-amber-500 transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
