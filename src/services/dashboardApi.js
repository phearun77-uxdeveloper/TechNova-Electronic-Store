import { supabase } from "./supabaseClient";
import { fetchRecentOrders } from "./ordersApi";

const LOW_STOCK_THRESHOLD = 5;

// Every status the `orders.status` check constraint allows — always shown,
// even at zero, so the status chart reflects the whole order lifecycle.
const ORDER_STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"];

// Builds the last 6 calendar months (oldest first), each defaulted to $0,
// so the revenue chart always has 6 bars regardless of which months
// actually have orders in them.
function buildLast6Months() {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    months.push({
      key,
      label: d.toLocaleDateString(undefined, { month: "short" }),
      fullLabel: d.toLocaleDateString(undefined, { month: "long", year: "numeric" }),
      revenue: 0,
    });
  }
  return months;
}

export async function fetchDashboardData() {
  const [
    { count: totalProducts, error: prodCountError },
    { count: totalCustomers, error: custCountError },
    { data: orders, error: ordersError },
    { data: orderItems, error: itemsError },
    { data: lowStockProducts, error: lowStockError },
    recentOrders,
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("id, total, status, created_at"),
    supabase.from("order_items").select("product_name, price, quantity"),
    supabase
      .from("products")
      .select("id, name, image, stock, category_id")
      .lte("stock", LOW_STOCK_THRESHOLD)
      .order("stock", { ascending: true })
      .limit(5),
    fetchRecentOrders(5),
  ]);

  if (prodCountError) throw new Error(prodCountError.message);
  if (custCountError) throw new Error(custCountError.message);
  if (ordersError) throw new Error(ordersError.message);
  if (itemsError) throw new Error(itemsError.message);
  if (lowStockError) throw new Error(lowStockError.message);

  const totalOrders = (orders || []).length;
  const totalRevenue = (orders || []).reduce((sum, o) => sum + Number(o.total || 0), 0);

  // Zero-filled so every known status renders, not just whichever happen to exist.
  const statusCounts = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0]));
  (orders || []).forEach((o) => {
    if (o.status in statusCounts) statusCounts[o.status] += 1;
    else statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
  });

  // Revenue for the last 6 calendar months — always 6 bars, $0 where there's no data.
  const monthBuckets = buildLast6Months();
  const monthIndex = Object.fromEntries(monthBuckets.map((m, i) => [m.key, i]));
  (orders || []).forEach((o) => {
    const d = new Date(o.created_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const idx = monthIndex[key];
    if (idx !== undefined) monthBuckets[idx].revenue += Number(o.total || 0);
  });

  // Best-selling products by revenue
  const productStats = {};
  (orderItems || []).forEach((item) => {
    if (!productStats[item.product_name]) productStats[item.product_name] = { units: 0, revenue: 0 };
    productStats[item.product_name].units += item.quantity;
    productStats[item.product_name].revenue += Number(item.price) * item.quantity;
  });
  const bestSellers = Object.entries(productStats)
    .map(([name, stats]) => ({ name, ...stats }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return {
    totalProducts: totalProducts || 0,
    totalOrders,
    totalRevenue,
    totalCustomers: totalCustomers || 0,
    statusCounts,
    revenueByMonth: monthBuckets,
    bestSellers,
    lowStockProducts: lowStockProducts || [],
    recentOrders,
  };
}
