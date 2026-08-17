import { supabase } from "./supabaseClient";

export async function fetchCustomers() {
  const [{ data: profiles, error: profileError }, { data: orders, error: orderError }] = await Promise.all([
    supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    supabase.from("orders").select("user_id, total"),
  ]);
  if (profileError) throw profileError;
  if (orderError) throw orderError;

  const statsByUser = {};
  (orders || []).forEach((o) => {
    if (!statsByUser[o.user_id]) statsByUser[o.user_id] = { orderCount: 0, totalSpent: 0 };
    statsByUser[o.user_id].orderCount += 1;
    statsByUser[o.user_id].totalSpent += Number(o.total || 0);
  });

  return (profiles || []).map((p) => ({
    ...p,
    orderCount: statsByUser[p.id]?.orderCount || 0,
    totalSpent: statsByUser[p.id]?.totalSpent || 0,
  }));
}

export async function updateCustomerRole(userId, role) {
  const { error } = await supabase.from("profiles").update({ role }).eq("id", userId);
  if (error) throw error;
}
