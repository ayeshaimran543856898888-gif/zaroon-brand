"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("zaroon_cart");
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to load cart from localStorage:", err);
    }
  }, []);

  // Persist to localStorage whenever cartItems changes
  useEffect(() => {
    try {
      localStorage.setItem("zaroon_cart", JSON.stringify(cartItems));
    } catch (err) {
      console.error("Failed to save cart to localStorage:", err);
    }
  }, [cartItems]);

  /**
   * Add a product to the cart.
   * If a product with the same id already exists, increment its qty instead.
   * @param {{ id, slug, name, category, price, primaryImage, qty?, size? }} product
   */
  function addToCart(product) {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex !== -1) {
        // Increment qty of existing item
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + (product.qty ?? 1),
        };
        return updated;
      }
      // Add as new item
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          price: product.price,
          primaryImage: product.primaryImage,
          qty: product.qty ?? 1,
          size: product.size ?? null,
        },
      ];
    });
  }

  /**
   * Remove an item from the cart by its index.
   * @param {number} index
   */
  function removeFromCart(index) {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  }

  /**
   * Update the quantity of a cart item by index.
   * Removes the item if qty drops to 0 or below.
   * @param {number} index
   * @param {number} qty
   */
  function updateQty(index, qty) {
    if (qty <= 0) {
      removeFromCart(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], qty };
      return updated;
    });
  }

  /** Clear the entire cart. */
  function clearCart() {
    setCartItems([]);
  }

  /** Total number of individual items in the cart. */
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  /** Subtotal = sum of price * qty for all items. */
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/**
 * Hook to consume the CartContext.
 * Must be used inside a <CartProvider>.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
