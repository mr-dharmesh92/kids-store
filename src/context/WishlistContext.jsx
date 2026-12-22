import { useEffect, useState } from "react";
import { WishlistContext } from "./useWishlist";
import { findProductByLegacyMatch } from "../data/products";

const WISHLIST_STORAGE_KEY = "kidsnest_wishlist_v2";
const LEGACY_WISHLIST_KEY = "kids-wishlist";

function loadInitialWishlist() {
  try {
    const savedV2 = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => findProductByLegacyMatch(item))
          .filter(Boolean);
      }
    }

    const legacy = localStorage.getItem(LEGACY_WISHLIST_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      localStorage.removeItem(LEGACY_WISHLIST_KEY);
      if (Array.isArray(parsed)) {
        const seen = new Set();
        const migrated = [];
        for (const item of parsed) {
          const product = findProductByLegacyMatch(item);
          if (product && !seen.has(product.id)) {
            seen.add(product.id);
            migrated.push(product);
          }
        }
        return migrated;
      }
    }
  } catch {
    localStorage.removeItem(WISHLIST_STORAGE_KEY);
    localStorage.removeItem(LEGACY_WISHLIST_KEY);
  }

  return [];
}

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(loadInitialWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistItems)
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [wishlistItems]);

  const addToWishlist = (product) => {
    if (!product?.id) return;
    setWishlistItems((prev) => {
      if (prev.some((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isInWishlist = (id) => wishlistItems.some((item) => item.id === id);

  const toggleWishlist = (product) => {
    if (!product?.id) return false;
    const exists = wishlistItems.some((item) => item.id === product.id);
    if (exists) {
      removeFromWishlist(product.id);
      return false;
    }
    addToWishlist(product);
    return true;
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
