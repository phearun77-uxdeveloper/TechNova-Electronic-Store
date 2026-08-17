import { supabase } from "./supabaseClient";
import { fetchProductById } from "./productsApi";

// Loads the signed-in user's cart from Supabase, joined with live product data.
export async function loadRemoteCart(userId) {
  const { data, error } = await supabase.from("cart_items").select("product_id, quantity").eq("user_id", userId);
  if (error) throw error;
  const items = await Promise.all(
    (data || []).map(async (row) => {
      try {
        const product = await fetchProductById(row.product_id);
        return { ...product, quantity: row.quantity };
      } catch {
        return null;
      }
    })
  );
  return items.filter(Boolean);
}

export async function upsertRemoteCartItem(userId, productId, quantity) {
  const { error } = await supabase
    .from("cart_items")
    .upsert({ user_id: userId, product_id: productId, quantity }, { onConflict: "user_id,product_id" });
  if (error) throw error;
}

export async function removeRemoteCartItem(userId, productId) {
  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId).eq("product_id", productId);
  if (error) throw error;
}

export async function clearRemoteCart(userId) {
  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId);
  if (error) throw error;
}
