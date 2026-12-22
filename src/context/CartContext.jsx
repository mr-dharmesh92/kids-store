import { useEffect, useState } from "react";
import { CartContext } from "./useCart";
import { findProductByLegacyMatch, getDefaultVariant } from "../data/products";
import { evaluateCoupon } from "../data/coupons";

const CART_STORAGE_KEY = "kidsnest_cart_v3";
const LEGACY_KEYS = ["kidsnest_cart_v2", "kids-cart"];

function makeCartKey(productId, sku) {
  return `${productId}::${sku || "default"}`;
}

function hydrateCartEntry(entry) {
  const product = findProductByLegacyMatch(entry);
  if (!product) return null;

  const matchedVariant =
    product.variants.find((v) => v.sku === entry.sku) ||
    getDefaultVariant(product);
  if (!matchedVariant || matchedVariant.stock <= 0) return null;

  const rawQty = Math.max(parseInt(entry.quantity, 10) || 1, 1);
  const quantity = Math.min(rawQty, matchedVariant.stock);

  return {
    cartKey: makeCartKey(product.id, matchedVariant.sku),
    id: product.id,
    slug: product.slug,
    title: product.title,
    brand: product.brand,
    category: product.category,
    age: product.age,
    image: product.image,
    sku: matchedVariant.sku,
    ageSize: matchedVariant.ageSize,
    color: matchedVariant.color,
    colorHex: matchedVariant.colorHex,
    price: matchedVariant.sellingPrice,
    originalPrice: matchedVariant.mrp,
    maxStock: matchedVariant.stock,
    quantity,
  };
}

function loadInitialCart() {
  try {
    const savedV3 = localStorage.getItem(CART_STORAGE_KEY);
    if (savedV3) {
      const parsed = JSON.parse(savedV3);
      if (Array.isArray(parsed)) {
        return parsed.map(hydrateCartEntry).filter(Boolean);
      }
    }

    for (const legacyKey of LEGACY_KEYS) {
      const legacy = localStorage.getItem(legacyKey);
      if (!legacy) continue;
      const parsed = JSON.parse(legacy);
      localStorage.removeItem(legacyKey);
      if (Array.isArray(parsed)) {
        const merged = new Map();
        for (const item of parsed) {
          const hydrated = hydrateCartEntry(item);
          if (!hydrated) continue;
          const prev = merged.get(hydrated.cartKey);
          if (prev) {
            merged.set(hydrated.cartKey, {
              ...prev,
              quantity: Math.min(prev.quantity + hydrated.quantity, prev.maxStock),
            });
          } else {
            merged.set(hydrated.cartKey, hydrated);
          }
        }
        return Array.from(merged.values());
      }
    }
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
    for (const key of LEGACY_KEYS) localStorage.removeItem(key);
  }

  return [];
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(loadInitialCart);
  const [couponCode, setCouponCode] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [cartItems]);

  const addToCart = (product, variant = null, quantity = 1) => {
    if (!product?.id) return { ok: false, message: "Invalid product." };

    const selectedVariant =
      variant ||
      product.variants?.find((v) => v.sku === product.sku) ||
      getDefaultVariant(product);

    if (!selectedVariant || selectedVariant.stock <= 0) {
      return { ok: false, message: "Selected variant is out of stock." };
    }

    const addQty = Math.max(parseInt(quantity, 10) || 1, 1);
    const cartKey = makeCartKey(product.id, selectedVariant.sku);

    let limited = false;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        const nextQty = Math.min(
          existing.quantity + addQty,
          selectedVariant.stock
        );
        if (existing.quantity + addQty > selectedVariant.stock) limited = true;
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: nextQty, maxStock: selectedVariant.stock }
            : item
        );
      }

      const initialQty = Math.min(addQty, selectedVariant.stock);
      if (addQty > selectedVariant.stock) limited = true;

      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          slug: product.slug,
          title: product.title,
          brand: product.brand,
          category: product.category,
          age: product.age,
          image: product.image,
          sku: selectedVariant.sku,
          ageSize: selectedVariant.ageSize,
          color: selectedVariant.color,
          colorHex: selectedVariant.colorHex,
          price: selectedVariant.sellingPrice,
          originalPrice: selectedVariant.mrp,
          maxStock: selectedVariant.stock,
          quantity: initialQty,
        },
      ];
    });

    return {
      ok: true,
      limited,
      message: limited
        ? `Maximum available stock (${selectedVariant.stock}) added.`
        : "Added to cart.",
    };
  };

  const removeFromCart = (keyOrId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.cartKey !== keyOrId && item.id !== keyOrId)
    );
  };

  const increaseQty = (keyOrId) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.cartKey !== keyOrId && item.id !== keyOrId) return item;
        if (item.quantity >= item.maxStock) return item;
        return { ...item, quantity: item.quantity + 1 };
      })
    );
  };

  const decreaseQty = (keyOrId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === keyOrId || item.id === keyOrId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCouponCode("");
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const couponEvaluation = couponCode
    ? evaluateCoupon(couponCode, totalPrice)
    : { valid: false, discount: 0, coupon: null, error: "" };

  const appliedCoupon = couponEvaluation.valid ? couponEvaluation.coupon : null;
  const couponDiscount = couponEvaluation.valid ? couponEvaluation.discount : 0;

  const applyCoupon = (rawCode) => {
    const result = evaluateCoupon(rawCode, totalPrice);
    if (result.valid) {
      setCouponCode(result.coupon.code);
    }
    return result;
  };

  const removeCoupon = () => {
    setCouponCode("");
  };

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
        appliedCoupon,
        couponDiscount,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
