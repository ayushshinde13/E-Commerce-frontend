import React, { createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../hooks/useToast';

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('maison_cart', []);
  const { addToast } = useToast();

  const addToCart = (product, size = 'M', color = 'Black', quantity = 1) => {
    if (!product.inStock) {
      addToast('Product is currently out of stock', 'error');
      return;
    }

    const cartItemId = `${product.id}-${size}-${color}`;
    
    setItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((item) => item.cartItemId === cartItemId);
      const limit = product.stockCount || 10;
      
      if (existingItemIndex > -1) {
        const existingItem = prevItems[existingItemIndex];
        const newQty = Math.min(existingItem.quantity + quantity, limit);
        
        if (existingItem.quantity >= limit) {
          addToast(`Only ${limit} units available in stock.`, 'info');
          return prevItems;
        }
        
        const newItems = [...prevItems];
        newItems[existingItemIndex] = {
          ...existingItem,
          quantity: newQty
        };
        addToast('✓ Added to cart', 'success');
        return newItems;
      } else {
        const newQty = Math.min(quantity, limit);
        addToast('✓ Added to cart', 'success');
        return [
          ...prevItems,
          {
            id: product.id,
            cartItemId,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.images[0],
            quantity: newQty,
            size,
            color,
            maxStock: limit
          }
        ];
      }
    });
  };

  const removeFromCart = (cartItemId) => {
    setItems((prevItems) => {
      const filtered = prevItems.filter((item) => item.cartItemId !== cartItemId);
      addToast('Removed from cart', 'neutral');
      return filtered;
    });
  };

  const updateQuantity = (cartItemId, qty) => {
    setItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.cartItemId === cartItemId) {
          const clampedQty = Math.max(1, Math.min(qty, item.maxStock));
          return { ...item, quantity: clampedQty };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
