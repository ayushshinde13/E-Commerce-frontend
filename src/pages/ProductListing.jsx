import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Grid, List, ChevronDown, X, Star, Search, AlertCircle } from 'lucide-react';
import { products, COLOR_HEX } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { useFilters } from '../hooks/useFilters';

export function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    category, setCategory,
    brand, setBrand,
    priceRange, setPriceRange,
    sizes, setSizes,
    colors, setColors,
    rating, setRating,
    tags, setTags,
    gender, setGender,
    sortBy, setSortBy,
    clearAllFilters,
    activeFiltersCount
  } = useFilters();

  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  // Accordion collapsed states for filters
  const [collapsed, setCollapsed] = useState({
    category: false,
    brand: false,
    price: false,
    size: false,
    color: false,
    rating: false,
    tags: false
  });

  const productsRef = useRef(null);
  const itemsPerPage = 12;

  // Search query from URL param
  const searchQuery = searchParams.get('search') || '';

  // Trigger skeleton loader shimmer on filter changes
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [category, brand, priceRange, sizes, colors, rating, tags, gender, sortBy, searchQuery]);

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [category, brand, priceRange, sizes, colors, rating, tags, gender, searchQuery]);

  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 1. FILTER & SORT PROCESS
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Filter by Category
    if (category) {
      result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    // Filter by Gender
    if (gender && gender !== 'All') {
      result = result.filter((p) => p.gender.toLowerCase() === gender.toLowerCase());
    }

    // Filter by Brand (multi-select)
    if (brand.length > 0) {
      result = result.filter((p) => brand.some((b) => b.toLowerCase() === p.brand.toLowerCase()));
    }

    // Filter by Sizes (multi-select)
    if (sizes.length > 0) {
      result = result.filter((p) => p.sizes.some((sz) => sizes.includes(sz)));
    }

    // Filter by Colors (multi-select)
    if (colors.length > 0) {
      result = result.filter((p) => p.colors.some((c) => colors.includes(c)));
    }

    // Filter by Rating (>= rating threshold)
    if (rating > 0) {
      result = result.filter((p) => p.rating >= rating);
    }

    // Filter by Price range
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by Tags (multi-select)
    if (tags.length > 0) {
      result = result.filter((p) => {
        // map URL tag names to product fields or p.tags array
        return tags.every((tag) => {
          const tLow = tag.toLowerCase();
          if (tLow === 'new arrivals') return p.isNew;
          if (tLow === 'on sale') return p.discount > 0;
          if (tLow === 'bestsellers') return p.tags && p.tags.includes('bestseller');
          if (tLow === 'trending') return p.tags && p.tags.includes('trending');
          if (tLow === 'limited') return p.tags && p.tags.includes('limited');
          return p.tags && p.tags.some((t) => t.toLowerCase() === tLow);
        });
      });
    }

    // Sort Results
    switch (sortBy) {
      case 'Price ↑':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'Price ↓':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'Newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'Best Rated':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'Most Reviewed':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'Featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [category, gender, brand, priceRange, sizes, colors, rating, tags, sortBy, searchQuery]);

  // Derived counts per category/brand for sidebar numbers
  const categoryCounts = useMemo(() => {
    const counts = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const brandCounts = useMemo(() => {
    const counts = {};
    products.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    });
    return counts;
  }, []);

  // Pagination totals
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    if (productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Toggle helpers for array parameters
  const toggleArrayItem = (key, list, setList, item) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  // Format active filters into list of chips
  const activeChips = useMemo(() => {
    const chips = [];
    if (category) chips.push({ label: `Category: ${category}`, onRemove: () => setCategory('') });
    if (gender !== 'All') chips.push({ label: `Gender: ${gender}`, onRemove: () => setGender('All') });
    if (rating > 0) chips.push({ label: `Rating: ${rating}★+`, onRemove: () => setRating(0) });
    if (priceRange[0] > 0 || priceRange[1] < 700) {
      chips.push({
        label: `Price: $${priceRange[0]} - $${priceRange[1]}`,
        onRemove: () => setPriceRange([0, 700])
      });
    }
    brand.forEach((b) => chips.push({ label: `Brand: ${b}`, onRemove: () => setBrand(brand.filter((x) => x !== b)) }));
    sizes.forEach((s) => chips.push({ label: `Size: ${s}`, onRemove: () => setSizes(sizes.filter((x) => x !== s)) }));
    colors.forEach((c) => chips.push({ label: `Color: ${c}`, onRemove: () => setColors(colors.filter((x) => x !== c)) }));
    tags.forEach((t) => chips.push({ label: t, onRemove: () => setTags(tags.filter((x) => x !== t)) }));
    if (searchQuery) chips.push({ label: `Search: "${searchQuery}"`, onRemove: () => setSearchParams((prev) => { prev.delete('search'); return prev; }) });

    return chips;
  }, [category, gender, rating, priceRange, brand, sizes, colors, tags, searchQuery, setCategory, setGender, setRating, setPriceRange, setBrand, setSizes, setColors, setTags, setSearchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-left" ref={productsRef}>
      
      {/* Breadcrumbs */}
      <nav className="text-xs text-stone-400 font-sans mb-3 flex items-center gap-1.5 font-bold uppercase tracking-wider">
        <Link to="/" className="hover:text-stone-700">Home</Link>
        <span>&gt;</span>
        <Link to="/products" className="hover:text-stone-700">Products</Link>
        {category && (
          <>
            <span>&gt;</span>
            <span className="text-stone-700">{category}</span>
          </>
        )}
      </nav>

      {/* Grid Banner or Search Result header */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between sm:items-end border-b border-stone-150 dark:border-stone-850 pb-5 gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
            {category ? category : searchQuery ? `Search Results` : 'All Products'}
          </h1>
          <p className="text-xs text-stone-450 dark:text-stone-550 mt-1 font-bold">
            {searchQuery ? `Found ${filteredProducts.length} items for "${searchQuery}"` : `Showing ${filteredProducts.length} of 48 products`}
          </p>
        </div>

        {/* View Switchers + Desktop Sort */}
        <div className="flex items-center gap-4">
          
          {/* Gender Tabs Selector */}
          <div className="flex border border-stone-200 dark:border-stone-800 rounded-full p-0.5 text-[10px] font-sans font-bold tracking-wider uppercase bg-stone-50 dark:bg-stone-900 shadow-sm">
            {['All', 'Men', 'Women', 'Unisex'].map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`px-3.5 py-1.5 rounded-full transition-all ${
                  gender === g
                    ? 'bg-stone-950 text-white dark:bg-stone-50 dark:text-stone-950'
                    : 'text-stone-500 hover:text-stone-850'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Grid/List layout toggle */}
          <div className="hidden sm:flex border border-stone-200 dark:border-stone-800 rounded-lg p-0.5 text-stone-400">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-stone-100 dark:bg-stone-800 text-stone-850 dark:text-white' : 'hover:text-stone-600'}`}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-stone-100 dark:bg-stone-800 text-stone-850 dark:text-white' : 'hover:text-stone-600'}`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop Sort Dropdown */}
          <div className="relative hidden sm:inline-block">
            <button
              onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
              className="flex items-center gap-1.5 px-4 py-2 border border-stone-200 dark:border-stone-800 rounded-xl bg-white dark:bg-stone-900 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:border-stone-300 transition-all shadow-xs"
            >
              Sort: {sortBy}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isSortDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isSortDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsSortDropdownOpen(false)} />
                  <motion.ul
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-1.5 w-44 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-xl z-20 overflow-hidden font-sans text-xs text-stone-700 dark:text-stone-300"
                  >
                    {['Featured', 'Price ↑', 'Price ↓', 'Newest', 'Best Rated', 'Most Reviewed'].map((option) => (
                      <li key={option}>
                        <button
                          onClick={() => {
                            setSortBy(option);
                            setIsSortDropdownOpen(false);
                          }}
                          className={`w-full text-left py-2.5 px-4 hover:bg-stone-50 dark:hover:bg-stone-850 font-medium ${
                            sortBy === option ? 'text-amber-500 font-bold bg-amber-500/5' : ''
                          }`}
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Active Filter Chips block */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center mb-6">
          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-stone-400">Filters:</span>
          {activeChips.map((chip, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 rounded-full"
            >
              {chip.label}
              <button onClick={chip.onRemove} className="hover:text-amber-900 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
          <button
            onClick={clearAllFilters}
            className="text-xs font-bold text-red-500 hover:text-red-700 underline font-sans"
          >
            Clear All ×
          </button>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="flex gap-8 items-start">
        
        {/* SIDEBAR FILTER (Desktop, Sticky, 280px wide) */}
        <aside className="hidden lg:block w-[280px] flex-shrink-0 sticky top-24 bg-white dark:bg-stone-900/20 border border-stone-100 dark:border-stone-850/80 rounded-2xl p-5 shadow-sm space-y-6 max-h-[85vh] overflow-y-auto">
          
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-stone-150 dark:border-stone-850">
            <span className="text-xs font-bold font-sans uppercase tracking-widest text-stone-900 dark:text-stone-200">
              Filter Options ({activeFiltersCount})
            </span>
            {activeFiltersCount > 0 && (
              <button onClick={clearAllFilters} className="text-[10px] text-red-500 hover:underline font-bold font-sans uppercase">
                Clear
              </button>
            )}
          </div>

          {/* 1. Category Accordion */}
          <div className="space-y-2 pb-5 border-b border-stone-150/50 dark:border-stone-850/50">
            <button
              onClick={() => toggleCollapse('category')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Category
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.category ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.category && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-2 pt-2 text-xs font-medium text-stone-600 dark:text-stone-300"
                >
                  {['Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Footwear'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(category === cat ? '' : cat)}
                      className={`flex justify-between w-full hover:text-amber-500 transition-colors py-0.5 ${category === cat ? 'text-amber-600 font-bold' : ''}`}
                    >
                      <span>{cat}</span>
                      <span className="text-stone-400 font-semibold">({categoryCounts[cat] || 0})</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Brand Accordion */}
          <div className="space-y-2 pb-5 border-b border-stone-150/50 dark:border-stone-850/50">
            <button
              onClick={() => toggleCollapse('brand')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Brands
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.brand ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.brand && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-2.5 pt-2 text-xs font-semibold text-stone-600 dark:text-stone-350"
                >
                  {['Everlane', 'COS', 'Toteme', 'Buck Mason', 'Reigning Champ', 'Cuyana', 'Arket', 'Lemaire'].map((br) => (
                    <label key={br} className="flex items-center gap-2 cursor-pointer hover:text-stone-900 dark:hover:text-white transition-colors">
                      <input
                        type="checkbox"
                        checked={brand.includes(br)}
                        onChange={() => toggleArrayItem('brand', brand, setBrand, br)}
                        className="rounded border-stone-300 dark:border-stone-700 text-amber-500 focus:ring-amber-400 w-4 h-4"
                      />
                      <span>{br}</span>
                      <span className="text-stone-400 font-normal ml-auto">({brandCounts[br] || 0})</span>
                    </label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Price Dual Slider / Inputs */}
          <div className="space-y-2 pb-5 border-b border-stone-150/50 dark:border-stone-850/50">
            <button
              onClick={() => toggleCollapse('price')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Price Range
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.price ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.price && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-3.5 pt-3"
                >
                  <div className="flex gap-3 justify-between items-center text-xs font-sans font-bold">
                    <div className="flex flex-col gap-1 w-1/2">
                      <span className="text-[9px] uppercase tracking-wider text-stone-450">Min Price</span>
                      <input
                        type="number"
                        min="0"
                        max="700"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Math.max(0, Number(e.target.value)), priceRange[1]])}
                        className="w-full border border-stone-250 dark:border-stone-850 rounded px-2 py-1 bg-transparent text-stone-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-1/2">
                      <span className="text-[9px] uppercase tracking-wider text-stone-450">Max Price</span>
                      <input
                        type="number"
                        min="0"
                        max="700"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Math.min(700, Number(e.target.value))])}
                        className="w-full border border-stone-250 dark:border-stone-850 rounded px-2 py-1 bg-transparent text-stone-800 dark:text-white"
                      />
                    </div>
                  </div>
                  
                  {/* Single range visual helper (Mock Dual slider) */}
                  <input
                    type="range"
                    min="0"
                    max="700"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="text-[10px] text-stone-400 font-semibold font-sans">
                    Displaying: ${priceRange[0]} — ${priceRange[1]}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Sizes Accordion */}
          <div className="space-y-2 pb-5 border-b border-stone-150/50 dark:border-stone-850/50">
            <button
              onClick={() => toggleCollapse('size')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Sizes
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.size ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.size && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden flex flex-wrap gap-1.5 pt-2"
                >
                  {['XS', 'S', 'M', 'L', 'XL', '7', '8', '9', '10', '11', '12'].map((sz) => {
                    const active = sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleArrayItem('sizes', sizes, setSizes, sz)}
                        className={`w-9 h-9 rounded-md border text-[10px] font-sans font-bold flex items-center justify-center transition-all ${
                          active
                            ? 'bg-stone-900 border-stone-900 text-white dark:bg-white dark:text-stone-900'
                            : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-stone-300'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5. Colors Accordion */}
          <div className="space-y-2 pb-5 border-b border-stone-150/50 dark:border-stone-850/50">
            <button
              onClick={() => toggleCollapse('color')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Colors
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.color ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.color && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden flex flex-wrap gap-2.5 pt-2"
                >
                  {Object.keys(COLOR_HEX).map((colName) => {
                    const hex = COLOR_HEX[colName];
                    const active = colors.includes(colName);
                    return (
                      <button
                        key={colName}
                        type="button"
                        onClick={() => toggleArrayItem('colors', colors, setColors, colName)}
                        className={`w-7 h-7 rounded-full border shadow-sm relative flex items-center justify-center transition-all ${
                          active ? 'ring-2 ring-amber-500 scale-105' : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: hex }}
                        title={colName}
                      >
                        {colName === 'White' && (
                          <span className="absolute inset-0 rounded-full border border-stone-200" />
                        )}
                        {active && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              colName === 'White' ? 'bg-stone-900' : 'bg-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 6. Rating Accordion */}
          <div className="space-y-2 pb-5 border-b border-stone-150/50 dark:border-stone-850/50">
            <button
              onClick={() => toggleCollapse('rating')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Rating
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.rating ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.rating && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-2 pt-2 text-xs font-semibold"
                >
                  {[5, 4, 3].map((val) => (
                    <button
                      key={val}
                      onClick={() => setRating(rating === val ? 0 : val)}
                      className={`flex items-center gap-1.5 w-full hover:text-amber-500 text-stone-600 dark:text-stone-300 transition-colors ${rating === val ? 'text-amber-500 font-bold' : ''}`}
                    >
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < val ? 'fill-current' : 'text-stone-200 dark:text-stone-800'}`} />
                        ))}
                      </div>
                      <span>{val === 5 ? '5.0' : `${val}.0+`}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 7. Tags Accordion */}
          <div className="space-y-2 pb-2">
            <button
              onClick={() => toggleCollapse('tags')}
              className="flex justify-between items-center w-full text-xs font-bold text-stone-900 dark:text-stone-150 uppercase tracking-widest"
            >
              Badges
              <ChevronDown className={`w-4 h-4 transition-transform ${collapsed.tags ? '-rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {!collapsed.tags && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-2.5 pt-2 text-xs font-semibold text-stone-600 dark:text-stone-350"
                >
                  {['New Arrivals', 'On Sale', 'Bestsellers', 'Trending', 'Limited'].map((badgeName) => (
                    <label key={badgeName} className="flex items-center gap-2 cursor-pointer hover:text-stone-900 dark:hover:text-white transition-colors">
                      <input
                        type="checkbox"
                        checked={tags.includes(badgeName)}
                        onChange={() => toggleArrayItem('tags', tags, setTags, badgeName)}
                        className="rounded border-stone-300 dark:border-stone-700 text-amber-500 focus:ring-amber-400 w-4 h-4"
                      />
                      <span>{badgeName}</span>
                    </label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </aside>

        {/* PRODUCTS LISTING CONTAINER */}
        <div className="flex-grow">
          {loading ? (
            /* Shimmer Skeleton Loaders (12 cards) */
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
              {[...Array(itemsPerPage)].map((_, i) => (
                <div
                  key={i}
                  className={`animate-pulse bg-white dark:bg-stone-900/20 border border-stone-100 dark:border-stone-850 rounded-2xl overflow-hidden p-4 ${
                    viewMode === 'grid' ? 'flex flex-col aspect-[3/5]' : 'flex flex-col md:flex-row gap-6'
                  }`}
                >
                  {/* Image skeleton */}
                  <div className={`bg-stone-200 dark:bg-stone-800 rounded-xl ${viewMode === 'grid' ? 'aspect-[3/4] w-full' : 'w-full md:w-48 aspect-[3/4]'}`} />
                  {/* Content skeleton */}
                  <div className="flex-grow space-y-3 mt-4 w-full">
                    <div className="h-3.5 bg-stone-200 dark:bg-stone-800 rounded w-1/3" />
                    <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded w-3/4" />
                    <div className="h-3.5 bg-stone-200 dark:bg-stone-800 rounded w-1/2" />
                    <div className="flex justify-between items-center pt-2">
                      <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded w-1/4" />
                      <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded w-1/5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 p-6 border border-stone-100 dark:border-stone-850 rounded-2xl bg-white dark:bg-stone-900/10 text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-950 flex items-center justify-center border border-stone-100 dark:border-stone-800 text-stone-300 dark:text-stone-700">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200">No Products Found</h3>
                <p className="text-xs text-stone-400 dark:text-stone-500 max-w-[260px] leading-relaxed mx-auto">
                  Try adjusting your size parameters, price caps, or clear active tags to discover products.
                </p>
              </div>
              <button
                onClick={clearAllFilters}
                className="py-2.5 px-6 rounded-full bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-xs tracking-wider uppercase hover:scale-[1.02] active:scale-95 transition-all shadow-sm"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            /* Real Products Render */
            <div className="space-y-8">
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
                    : 'grid-cols-1'
                }`}
              >
                {paginatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} variant={viewMode} />
                ))}
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-1.5 pt-6 font-sans text-xs font-bold">
                  {/* Prev */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="py-2 px-3.5 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-550 dark:text-stone-350 hover:bg-stone-50 dark:hover:bg-stone-850 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Prev
                  </button>

                  {/* Page numbers */}
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1;
                    const active = currentPage === page;
                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`w-9 h-9 rounded-lg border transition-all ${
                          active
                            ? 'bg-stone-900 border-stone-900 text-white dark:bg-white dark:text-stone-900'
                            : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-850'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  {/* Next */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="py-2 px-3.5 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-550 dark:text-stone-350 hover:bg-stone-50 dark:hover:bg-stone-850 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* MOBILE STICKY BOTTOM FILTER BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden p-3 bg-white/80 dark:bg-stone-900/80 border-t border-stone-150 dark:border-stone-850 backdrop-blur-md flex gap-3 shadow-xl">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex-grow flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 font-sans font-bold text-xs tracking-wider uppercase shadow-sm"
        >
          <SlidersHorizontal className="w-4.5 h-4.5" />
          Filters ({activeFiltersCount})
        </button>
        <button
          onClick={() => {
            // Sort bottom sheet trigger
            setIsMobileFilterOpen(true);
            setCollapsed((prev) => ({ ...prev, sortBy: false }));
          }}
          className="py-3.5 px-6 rounded-full border border-stone-250 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-850 font-sans font-bold text-xs tracking-wider uppercase text-stone-700 dark:text-stone-200 bg-white dark:bg-stone-900"
        >
          Sort
        </button>
      </div>

      {/* MOBILE FILTER BOTTOM SHEET DRAWER */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm lg:hidden"
            />
            {/* Slide-Up content */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 z-55 max-h-[85vh] bg-white dark:bg-stone-900 rounded-t-2xl flex flex-col shadow-2xl border-t border-stone-100 dark:border-stone-800 lg:hidden overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-stone-150 dark:border-stone-800">
                <span className="text-sm font-bold font-sans tracking-wider text-stone-900 dark:text-stone-100 uppercase">
                  Filters & Sort ({activeFiltersCount})
                </span>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-250"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable filter sections */}
              <div className="flex-grow overflow-y-auto p-4 space-y-6">
                
                {/* SORT OPTION FOR MOBILE */}
                <div className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-805">
                  <span className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest block">Sort By</span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    {['Featured', 'Price ↑', 'Price ↓', 'Newest', 'Best Rated', 'Most Reviewed'].map((option) => (
                      <button
                        key={option}
                        onClick={() => setSortBy(option)}
                        className={`py-2 px-3 rounded-lg border text-left font-sans ${sortBy === option ? 'border-amber-500 bg-amber-500/10 text-amber-600 font-bold' : 'border-stone-200 dark:border-stone-800'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 1. Category */}
                <div className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-805">
                  <span className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest block">Category</span>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    {['Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Footwear'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(category === cat ? '' : cat)}
                        className={`py-1.5 px-3 rounded-full border ${category === cat ? 'border-amber-500 bg-amber-500/10 text-amber-600 font-bold' : 'border-stone-200 dark:border-stone-800'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Brand */}
                <div className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-805">
                  <span className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest block">Brands</span>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    {['Everlane', 'COS', 'Toteme', 'Buck Mason', 'Reigning Champ', 'Cuyana'].map((br) => {
                      const active = brand.includes(br);
                      return (
                        <button
                          key={br}
                          onClick={() => toggleArrayItem('brand', brand, setBrand, br)}
                          className={`py-1.5 px-3 rounded-full border ${active ? 'border-amber-500 bg-amber-500/10 text-amber-600 font-bold' : 'border-stone-200 dark:border-stone-800'}`}
                        >
                          {br}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Price */}
                <div className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-805">
                  <span className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest block">Price Range</span>
                  <div className="flex gap-4">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-1/2 border border-stone-200 rounded px-3 py-1.5 text-xs bg-transparent dark:border-stone-800"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-1/2 border border-stone-200 rounded px-3 py-1.5 text-xs bg-transparent dark:border-stone-800"
                    />
                  </div>
                </div>

                {/* 4. Sizes */}
                <div className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-850">
                  <span className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest block">Sizes</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['XS', 'S', 'M', 'L', 'XL', '7', '8', '9', '10', '11', '12'].map((sz) => {
                      const active = sizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          onClick={() => toggleArrayItem('sizes', sizes, setSizes, sz)}
                          className={`w-9 h-9 rounded-md border text-[10px] font-sans font-bold flex items-center justify-center ${active ? 'bg-stone-900 border-stone-900 text-white dark:bg-white dark:text-stone-900' : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300'}`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Colors */}
                <div className="space-y-2 pb-4">
                  <span className="text-xs font-bold text-stone-950 dark:text-stone-100 uppercase tracking-widest block">Colors</span>
                  <div className="flex flex-wrap gap-3">
                    {Object.keys(COLOR_HEX).map((colName) => {
                      const hex = COLOR_HEX[colName];
                      const active = colors.includes(colName);
                      return (
                        <button
                          key={colName}
                          onClick={() => toggleArrayItem('colors', colors, setColors, colName)}
                          className={`w-8 h-8 rounded-full border shadow-sm relative flex items-center justify-center ${active ? 'ring-2 ring-amber-500 scale-105' : ''}`}
                          style={{ backgroundColor: hex }}
                        >
                          {colName === 'White' && <span className="absolute inset-0 rounded-full border border-stone-250" />}
                          {active && <span className={`w-1.5 h-1.5 rounded-full ${colName === 'White' ? 'bg-stone-900' : 'bg-white'}`} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Bottom Apply Bar */}
              <div className="p-4 bg-stone-50 dark:bg-stone-950 border-t border-stone-150 dark:border-stone-800 flex gap-3">
                <button
                  onClick={clearAllFilters}
                  className="w-1/3 py-3 border border-stone-250 dark:border-stone-800 rounded-full font-sans font-bold text-xs uppercase text-stone-600 dark:text-stone-300"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-2/3 py-3 bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-900 rounded-full font-sans font-bold text-xs uppercase"
                >
                  Apply Filters
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Extra bottom padding to avoid mobile filter sheet clipping */}
      <div className="h-16 lg:hidden" />
    </div>
  );
}
