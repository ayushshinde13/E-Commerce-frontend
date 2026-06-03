# MAISON — Premium Editorial E-Commerce Store

**MAISON** is a complete, production-ready, premium E-Commerce Frontend built using **React 18**, **Tailwind CSS v4**, **Lucide React**, and **Framer Motion**. The design matches high-end minimalist editorial retail labels (e.g. SSENSE / Arc'teryx), combining a clean warm-white base (#fafaf9) with deep charcoal tones (#1c1917) and rich amber/terracotta gradients.

---

## 🌟 Key Features

1. **Editorial Homepage:**
   - Animated visual split hero section featuring a custom-generated local fashion asset.
   - Bento-box asymmetric grid for categories routing (Tops, Bottoms, Outerwear, Accessories, Footwear).
   - Discover tabs (Trending, New, Sale, Bestsellers) with load-more pagination.
   - Infinite brand marquee strip andverified reviews metrics.
2. **Product Catalog & Filtering:**
   - 48 fully detailed fashion products matching authentic specs and high-quality Unsplash images (4 per product).
   - Collapsible filter sidebar synchronizing states (price dual range sliders, multi-select size pills, color swatches, rating stars, badges) with the **URL Query Parameters** for direct navigation.
   - Grid vs List view layout togglers and skeleton loader states (300ms mock delay).
3. **Interactive Detailed Views:**
   - Gallery with hover-zoom, prev/next arrows, swipe navigators, and active thumbnail rings.
   - Accordion drawers for specifications and a mock sizing matrix modal.
   - Recently Viewed history strip logging the last 8 viewed items via localStorage.
4. **Selections & Checkouts:**
   - Interactive slide-out cart drawer with a free-shipping progression gauge.
   - Full checkout reviews featuring quantity modifications and "SAVE10" coupon validator (triggers a red shake feedback animation on failure).
   - Stacked visual toast notifications (max 3) with auto-dismiss timers and linear progress meters.

---

## 📁 Project Architecture

- `src/data/products.js`: Holds product catalog specifications.
- `src/context/`:
  - `CartContext.jsx`: Handles adding, editing, clearing cart selections, and localStorage.
  - `WishlistContext.jsx`: Heart wishlist toggling.
  - `SearchContext.jsx`: Expanding search overlays and suggestion logs.
  - `FilterContext.jsx`: Synchronizes sidebar parameters with React Router `searchParams`.
  - `ToastContext.jsx`: Manages toast notifications triggers.
- `src/components/`: Shared modules for Navbar, Footer, Toast sheets, ProductCard, and CartDrawer.
- `src/pages/`: Modular page views for Home, Listings, Details, Cart, and Wishlist.
- `src/App.jsx`: Global router layout.

---

## 🚀 Running the Project

Ensure you have [Node.js](https://nodejs.org) installed, then execute:

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

### 3. Build for Production Compilation
```bash
npm run build
```
Optimized compiled HTML, CSS, and JS bundle packages will be generated inside the `/dist` directory.
