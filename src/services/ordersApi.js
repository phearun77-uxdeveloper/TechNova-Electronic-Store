import { supabase } from "./supabaseClient";

export async function placeOrder({ userId, items, subtotal, discountAmount, shipping, tax, total, couponCode }) {
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      coupon_code: couponCode || null,
      subtotal,
      discount_amount: discountAmount,
      shipping,
      tax,
      total,
      status: "paid",
    })
    .select()
    .single();
  if (orderError) throw orderError;

  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.id,
    product_name: item.name,
    price: item.price,
    quantity: item.quantity,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
  if (itemsError) throw itemsError;

  return order;
}

export async function fetchMyOrders(userId) {
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

// ---------- Admin ----------

// `orders.user_id` has two foreign keys (auth.users and profiles) so the
// relationship is named explicitly to avoid any embedding ambiguity.
const ADMIN_ORDER_SELECT = "*, order_items(*), customer:profiles!orders_user_id_profiles_fkey(email, full_name)";

export async function fetchAllOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select(ADMIN_ORDER_SELECT)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message || "Failed to load orders");
  return data || [];
}

export async function fetchOrderById(orderId) {
  const { data, error } = await supabase.from("orders").select(ADMIN_ORDER_SELECT).eq("id", orderId).single();
  if (error) throw new Error(error.message || "Failed to load order");
  return data;
}

export async function updateOrderStatus(orderId, status) {
  const { error } = await supabase.from("orders").update({ status }).eq("id", orderId);
  if (error) throw new Error(error.message || "Failed to update order status");
}

export async function fetchRecentOrders(limit = 5) {
  const { data, error } = await supabase
    .from("orders")
    .select(ADMIN_ORDER_SELECT)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message || "Failed to load recent orders");
  return data || [];
}
