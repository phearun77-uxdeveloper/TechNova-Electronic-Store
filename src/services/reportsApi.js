import { supabase } from "./supabaseClient";

export const RANGE_OPTIONS = [
  { value: "7d", label: "7 Days" },
  { value: "30d", label: "30 Days" },
  { value: "6m", label: "6 Months" },
  { value: "1y", label: "1 Year" },
];

function getCutoffDate(range) {
  const d = new Date();
  switch (range) {
    case "7d":
      d.setDate(d.getDate() - 7);
      break;
    case "30d":
      d.setDate(d.getDate() - 30);
      break;
    case "6m":
      d.setMonth(d.getMonth() - 6);
      break;
    case "1y":
      d.setFullYear(d.getFullYear() - 1);
      break;
    default:
      d.setDate(d.getDate() - 30);
  }
  return d;
}

// Short ranges (7d/30d) bucket revenue by day; longer ranges bucket by month.
function bucketRevenue(orders, range) {
  const byDay = range === "7d" || range === "30d";
  const buckets = {};
  orders.forEach((o) => {
    const d = new Date(o.created_at);
    const key = byDay
      ? d.toISOString().slice(0, 10)
      : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    buckets[key] = (buckets[key] || 0) + Number(o.total || 0);
  });
  return Object.entries(buckets)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, revenue]) => ({
      key,
      label: byDay
        ? new Date(key).toLocaleDateString(undefined, { month: "short", day: "numeric" })
        : key,
      revenue,
    }));
}

export async function fetchReportsData(range = "30d") {
  const cutoff = getCutoffDate(range);

  const { data: orders, error: ordersError } = await supabase
    .from("orders")
    .select("id, total, status, created_at")
    .gte("created_at", cutoff.toISOString());
  if (ordersError) throw new Error(ordersError.message);

  const orderIds = (orders || []).map((o) => o.id);
  let orderItems = [];
  if (orderIds.length > 0) {
    const { data, error } = await supabase
      .from("order_items")
      .select("product_name, price, quantity, order_id, products(category_id)")
      .in("order_id", orderIds);
    if (error) throw new Error(error.message);
    orderItems = data || [];
  }

  const { data: categories, error: catError } = await supabase.from("categories").select("id, label");
  if (catError) throw new Error(catError.message);
  const categoryLabels = Object.fromEntries((categories || []).map((c) => [c.id, c.label]));

  const totalRevenue = (orders || []).reduce((sum, o) => sum + Number(o.total || 0), 0);
  const totalOrders = (orders || []).length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const statusCounts = {};
  (orders || []).forEach((o) => {
    statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
  });

  const revenueByPeriod = bucketRevenue(orders || [], range);

  const productStats = {};
  const categoryStats = {};
  orderItems.forEach((item) => {
    if (!productStats[item.product_name]) productStats[item.product_name] = { units: 0, revenue: 0 };
    productStats[item.product_name].units += item.quantity;
    productStats[item.product_name].revenue += Number(item.price) * item.quantity;

    const categoryId = item.products?.category_id || "uncategorized";
    if (!categoryStats[categoryId]) categoryStats[categoryId] = { units: 0, revenue: 0 };
    categoryStats[categoryId].units += item.quantity;
    categoryStats[categoryId].revenue += Number(item.price) * item.quantity;
  });

  const topProducts = Object.entries(productStats)
    .map(([name, stats]) => ({ name, ...stats }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  const salesByCategory = Object.entries(categoryStats)
    .map(([id, stats]) => ({ id, label: categoryLabels[id] || id, ...stats }))
    .sort((a, b) => b.revenue - a.revenue);

  return { totalRevenue, totalOrders, avgOrderValue, statusCounts, revenueByPeriod, topProducts, salesByCategory, range };
}
