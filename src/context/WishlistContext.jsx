import React, { createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../hooks/useToast';

export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('maison_wishlist', []);
  const { addToast } = useToast();

  const isWishlisted = (id) => {
    return items.some((item) => item.id === id);
  };

  const toggleWishlist = (product) => {
    setItems((prevItems) => {
      const exists = prevItems.some((item) => item.id === product.id);
      if (exists) {
        const filtered = prevItems.filter((item) => item.id !== product.id);
        addToast('✗ Removed from wishlist', 'neutral');
        return filtered;
      } else {
        addToast('♡ Added to wishlist', 'pink');
        return [
          ...prevItems,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0]
          }
        ];
      }
    });
  };

  const wishlistCount = items.length;

  return (
    <WishlistContext.Provider
      value={{
        items,
        toggleWishlist,
        isWishlisted,
        wishlistCount
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
