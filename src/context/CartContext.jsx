import { useEffect, useState } from "react";
import { CartContext } from "./useCart";
import { findProductByLegacyMatch } from "../data/products";

const CART_STORAGE_KEY = "kidsnest_cart_v2";
const LEGACY_CART_KEY = "kids-cart";

function loadInitialCart() {
  try {
    const savedV2 = localStorage.getItem(CART_STORAGE_KEY);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => {
            const product = findProductByLegacyMatch(item);
            if (!product) return null;
            const quantity = Math.max(parseInt(item.quantity, 10) || 1, 1);
            return { ...product, quantity };
          })
          .filter(Boolean);
      }
    }

    const legacy = localStorage.getItem(LEGACY_CART_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      localStorage.removeItem(LEGACY_CART_KEY);
      if (Array.isArray(parsed)) {
        const merged = new Map();
        for (const item of parsed) {
          const product = findProductByLegacyMatch(item);
          if (!product) continue;
          const qty = Math.max(parseInt(item.quantity, 10) || 1, 1);
          const existing = merged.get(product.id);
          merged.set(product.id, {
            ...product,
            quantity: existing ? existing.quantity + qty : qty,
          });
        }
        return Array.from(merged.values());
      }
    }
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
    localStorage.removeItem(LEGACY_CART_KEY);
  }

  return [];
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [cartItems]);

  const addToCart = (product) => {
    if (!product?.id) return;
    const addQty = Math.max(parseInt(product.quantity, 10) || 1, 1);

    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + addQty }
            : item
        );
      }
      return [...prev, { ...product, quantity: addQty }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
