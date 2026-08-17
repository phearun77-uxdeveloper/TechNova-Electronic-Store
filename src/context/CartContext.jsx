import { createContext, useContext, useEffect, useMemo, useState, useCallback, useRef } from "react";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../services/storage";
import { loadRemoteCart, upsertRemoteCartItem, removeRemoteCartItem, clearRemoteCart } from "../services/cartApi";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => loadFromStorage(STORAGE_KEYS.CART, []));
  const [coupon, setCoupon] = useState(() => loadFromStorage(`${STORAGE_KEYS.CART}.coupon`, null));
  const syncedUserId = useRef(null);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CART, items);
  }, [items]);

  useEffect(() => {
    saveToStorage(`${STORAGE_KEYS.CART}.coupon`, coupon);
  }, [coupon]);

  // On login, pull the user's saved cart from Supabase and merge with any local (guest) cart
  useEffect(() => {
    if (!user || syncedUserId.current === user.id) return;
    syncedUserId.current = user.id;
    (async () => {
      try {
        const remote = await loadRemoteCart(user.id);
        setItems((local) => {
          const merged = [...remote];
          local.forEach((localItem) => {
            const existing = merged.find((m) => m.id === localItem.id);
            if (existing) {
              existing.quantity = Math.max(existing.quantity, localItem.quantity);
            } else {
              merged.push(localItem);
            }
          });
          merged.forEach((item) => upsertRemoteCartItem(user.id, item.id, item.quantity).catch(() => {}));
          return merged;
        });
      } catch (err) {
        console.warn("Failed to sync cart from Supabase", err);
      }
    })();
  }, [user]);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        const maxQty = product.stock ?? 99;
        const nextQty = existing ? Math.min(existing.quantity + quantity, maxQty) : Math.min(quantity, maxQty);
        if (user) upsertRemoteCartItem(user.id, product.id, nextQty).catch(() => {});
        if (existing) {
          return prev.map((i) => (i.id === product.id ? { ...i, quantity: nextQty } : i));
        }
        return [...prev, { ...product, quantity: nextQty }];
      });
    },
    [user]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((i) => i.id !== productId));
      if (user) removeRemoteCartItem(user.id, productId).catch(() => {});
    },
    [user]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      setItems((prev) =>
        prev
          .map((i) => (i.id === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock ?? 99)) } : i))
          .filter((i) => i.quantity > 0)
      );
      if (user) upsertRemoteCartItem(user.id, productId, quantity).catch(() => {});
    },
    [user]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
    if (user) clearRemoteCart(user.id).catch(() => {});
  }, [user]);

  const applyCoupon = useCallback((code, discountPercent) => {
    setCoupon({ code, discountPercent });
  }, []);

  const removeCoupon = useCallback(() => setCoupon(null), []);

  const isInCart = useCallback((productId) => items.some((i) => i.id === productId), [items]);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);
  const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const discountAmount = useMemo(
    () => (coupon ? Math.round(subtotal * (coupon.discountPercent / 100) * 100) / 100 : 0),
    [coupon, subtotal]
  );
  const shipping = useMemo(() => (items.length === 0 || subtotal > 100 ? 0 : 9.99), [subtotal, items.length]);
  const tax = useMemo(() => Math.round((subtotal - discountAmount) * 0.08 * 100) / 100, [subtotal, discountAmount]);
  const total = useMemo(
    () => Math.max(0, subtotal - discountAmount + shipping + tax),
    [subtotal, discountAmount, shipping, tax]
  );

  const value = useMemo(
    () => ({
      items,
      coupon,
      totalItems,
      subtotal,
      discountAmount,
      shipping,
      tax,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      isInCart,
    }),
    [items, coupon, totalItems, subtotal, discountAmount, shipping, tax, total, addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon, isInCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
