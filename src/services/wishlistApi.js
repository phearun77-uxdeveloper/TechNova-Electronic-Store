import { supabase } from "./supabaseClient";
import { fetchProductById } from "./productsApi";

export async function loadRemoteWishlist(userId) {
  const { data, error } = await supabase.from("wishlist_items").select("product_id").eq("user_id", userId);
  if (error) throw error;
  const items = await Promise.all(
    (data || []).map(async (row) => {
      try {
        return await fetchProductById(row.product_id);
      } catch {
        return null;
      }
    })
  );
  return items.filter(Boolean);
}

export async function addRemoteWishlistItem(userId, productId) {
  const { error } = await supabase
    .from("wishlist_items")
    .upsert({ user_id: userId, product_id: productId }, { onConflict: "user_id,product_id" });
  if (error) throw error;
}

export async function removeRemoteWishlistItem(userId, productId) {
  const { error } = await supabase.from("wishlist_items").delete().eq("user_id", userId).eq("product_id", productId);
  if (error) throw error;
}
