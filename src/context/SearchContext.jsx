import React, { createContext, useState, useMemo } from 'react';
import { products } from '../data/products';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useLocalStorage('maison_recent_searches', [
    'Wool Coat',
    'Denim',
    'Chelsea Boots',
    'COS'
  ]);

  const addRecentSearch = (term) => {
    if (!term || term.trim() === '') return;
    const trimmed = term.trim();
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 5); // Limit to last 5
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const results = useMemo(() => {
    if (!query || query.trim() === '') return [];
    const searchLow = query.toLowerCase().trim();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLow) ||
        p.brand.toLowerCase().includes(searchLow) ||
        p.category.toLowerCase().includes(searchLow) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(searchLow)))
    );
  }, [query]);

  return (
    <SearchContext.Provider
      value={{
        query,
        setQuery,
        results,
        isSearchOpen,
        setIsSearchOpen,
        recentSearches,
        addRecentSearch,
        clearRecentSearches
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}
