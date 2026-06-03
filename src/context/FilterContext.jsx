import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse state from URL params on load or change
  const category = searchParams.get('category') || '';
  const gender = searchParams.get('gender') || 'All';
  const sortBy = searchParams.get('sortBy') || 'Featured';
  const rating = Number(searchParams.get('rating')) || 0;
  
  const brand = useMemo(() => {
    const b = searchParams.get('brand');
    return b ? b.split(',').filter(Boolean) : [];
  }, [searchParams]);

  const sizes = useMemo(() => {
    const s = searchParams.get('sizes');
    return s ? s.split(',').filter(Boolean) : [];
  }, [searchParams]);

  const colors = useMemo(() => {
    const c = searchParams.get('colors');
    return c ? c.split(',').filter(Boolean) : [];
  }, [searchParams]);

  const tags = useMemo(() => {
    const t = searchParams.get('tags');
    return t ? t.split(',').filter(Boolean) : [];
  }, [searchParams]);

  const priceRange = useMemo(() => {
    const min = Number(searchParams.get('minPrice')) || 0;
    const max = Number(searchParams.get('maxPrice')) || 700;
    return [min, max];
  }, [searchParams]);

  // Method to update URL params
  const updateFilter = useCallback((key, value) => {
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      
      if (value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
        nextParams.delete(key);
      } else if (Array.isArray(value)) {
        nextParams.set(key, value.filter(Boolean).join(','));
      } else {
        nextParams.set(key, String(value));
      }
      
      return nextParams;
    }, { replace: true });
  }, [setSearchParams]);

  const setCategory = useCallback((val) => updateFilter('category', val), [updateFilter]);
  const setGender = useCallback((val) => updateFilter('gender', val), [updateFilter]);
  const setSortBy = useCallback((val) => updateFilter('sortBy', val), [updateFilter]);
  const setRating = useCallback((val) => updateFilter('rating', val === 0 ? null : val), [updateFilter]);
  
  const setBrand = useCallback((val) => {
    updateFilter('brand', val);
  }, [updateFilter]);

  const setSizes = useCallback((val) => {
    updateFilter('sizes', val);
  }, [updateFilter]);

  const setColors = useCallback((val) => {
    updateFilter('colors', val);
  }, [updateFilter]);

  const setTags = useCallback((val) => {
    updateFilter('tags', val);
  }, [updateFilter]);

  const setPriceRange = useCallback((range) => {
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      if (range[0] === 0 && range[1] === 700) {
        nextParams.delete('minPrice');
        nextParams.delete('maxPrice');
      } else {
        nextParams.set('minPrice', String(range[0]));
        nextParams.set('maxPrice', String(range[1]));
      }
      return nextParams;
    }, { replace: true });
  }, [setSearchParams]);

  const clearAllFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  // Count active filters (excluding default values like gender=All, sortBy=Featured)
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (category) count++;
    if (gender !== 'All') count++;
    if (brand.length > 0) count++;
    if (sizes.length > 0) count++;
    if (colors.length > 0) count++;
    if (rating > 0) count++;
    if (tags.length > 0) count++;
    if (priceRange[0] > 0 || priceRange[1] < 700) count++;
    return count;
  }, [category, gender, brand, sizes, colors, rating, tags, priceRange]);

  return (
    <FilterContext.Provider
      value={{
        category,
        setCategory,
        brand,
        setBrand,
        priceRange,
        setPriceRange,
        sizes,
        setSizes,
        colors,
        setColors,
        rating,
        setRating,
        tags,
        setTags,
        gender,
        setGender,
        sortBy,
        setSortBy,
        clearAllFilters,
        activeFiltersCount
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}
