import { createContext, useContext, useEffect, useMemo, useState, useCallback, useRef } from "react";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../services/storage";
import { loadRemoteWishlist, addRemoteWishlistItem, removeRemoteWishlistItem } from "../services/wishlistApi";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => loadFromStorage(STORAGE_KEYS.WISHLIST, []));
  const syncedUserId = useRef(null);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.WISHLIST, items);
  }, [items]);

  useEffect(() => {
    if (!user || syncedUserId.current === user.id) return;
    syncedUserId.current = user.id;
    (async () => {
      try {
        const remote = await loadRemoteWishlist(user.id);
        setItems((local) => {
          const merged = [...remote];
          local.forEach((localItem) => {
            if (!merged.some((m) => m.id === localItem.id)) merged.push(localItem);
          });
          merged.forEach((item) => addRemoteWishlistItem(user.id, item.id).catch(() => {}));
          return merged;
        });
      } catch (err) {
        console.warn("Failed to sync wishlist from Supabase", err);
      }
    })();
  }, [user]);

  const addToWishlist = useCallback(
    (product) => {
      setItems((prev) => (prev.some((i) => i.id === product.id) ? prev : [...prev, product]));
      if (user) addRemoteWishlistItem(user.id, product.id).catch(() => {});
    },
    [user]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((i) => i.id !== productId));
      if (user) removeRemoteWishlistItem(user.id, productId).catch(() => {});
    },
    [user]
  );

  const toggleWishlist = useCallback(
    (product) => {
      setItems((prev) => {
        const exists = prev.some((i) => i.id === product.id);
        if (user) {
          if (exists) removeRemoteWishlistItem(user.id, product.id).catch(() => {});
          else addRemoteWishlistItem(user.id, product.id).catch(() => {});
        }
        return exists ? prev.filter((i) => i.id !== product.id) : [...prev, product];
      });
    },
    [user]
  );

  const isInWishlist = useCallback((productId) => items.some((i) => i.id === productId), [items]);

  const clearWishlist = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist, clearWishlist }),
    [items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist, clearWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}
