import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  ClipboardList,
  DollarSign,
  Users,
  AlertTriangle,
  TrendingUp,
  PieChart,
  Flame,
  PackageX,
  RefreshCw,
} from "lucide-react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import RevenueChart from "../../components/admin/RevenueChart";
import OrderStatusChart from "../../components/admin/OrderStatusChart";
import { fetchDashboardData } from "../../services/dashboardApi";
import { formatPrice } from "../../utils/format";

const STATUS_VARIANT = {
  pending: "orange",
  paid: "blue",
  shipped: "cyan",
  delivered: "emerald",
  cancelled: "slate",
};

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchDashboardData());
    } catch (err) {
      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;

  if (error) {
    return (
      <div className="card-surface flex flex-col items-center gap-3 p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <AlertTriangle size={22} />
        </span>
        <h3 className="font-semibold text-ink dark:text-white">Couldn't load dashboard</h3>
        <p className="max-w-sm text-sm text-slate">{error}</p>
        <Button icon={RefreshCw} onClick={load} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  const statCards = [
    { label: "Total Products", value: data.totalProducts, icon: Package, iconClass: "bg-blue/10 text-blue", to: "/admin/products" },
    { label: "Total Orders", value: data.totalOrders, icon: ClipboardList, iconClass: "bg-orange/10 text-orange", to: "/admin/orders" },
    { label: "Total Revenue", value: formatPrice(data.totalRevenue), icon: DollarSign, iconClass: "bg-emerald/10 text-emerald" },
    { label: "Total Customers", value: data.totalCustomers, icon: Users, iconClass: "bg-cyan/10 text-cyan", to: "/admin/customers" },
  ];

  const maxBestSeller = Math.max(1, ...data.bestSellers.map((p) => p.revenue));

  return (
    <div className="flex flex-col gap-6">
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, iconClass, to }) => {
          const content = (
            <div className="card-surface flex items-center gap-4 p-5 h-full">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
                <Icon size={20} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-lg font-bold text-ink dark:text-white">{value}</p>
                <p className="text-xs text-slate">{label}</p>
              </div>
            </div>
          );
          return to ? (
            <Link key={label} to={to} className="hover:opacity-80 transition-opacity">
              {content}
            </Link>
          ) : (
            <div key={label}>{content}</div>
          );
        })}
      </div>

      {/* Revenue chart + order status */}
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="card-surface p-5">
          <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
            <TrendingUp size={15} className="text-blue" /> Revenue — last 6 months
          </h3>
          <RevenueChart data={data.revenueByMonth} />
        </div>

        <div className="card-surface p-5">
          <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
            <PieChart size={15} className="text-blue" /> Order Status
          </h3>
          <OrderStatusChart statusCounts={data.statusCounts} />
        </div>
      </div>

      {/* Recent orders */}
      <div className="card-surface p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink dark:text-white">Recent Orders</h3>
          <Link to="/admin/orders" className="text-xs font-medium text-blue hover:text-blue-dark">
            View all
          </Link>
        </div>
        {data.recentOrders.length === 0 ? (
          <p className="text-sm text-slate">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs uppercase tracking-wider text-slate">
                  <th className="py-2 pr-4">Order</th>
                  <th className="py-2 pr-4">Customer</th>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {data.recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-2.5 pr-4 font-mono text-xs text-slate">#{order.id.slice(0, 8)}</td>
                    <td className="py-2.5 pr-4 text-ink dark:text-white">{order.customer?.full_name || order.customer?.email || "Unknown"}</td>
                    <td className="py-2.5 pr-4 text-slate">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="py-2.5 pr-4 font-medium text-ink dark:text-white">{formatPrice(order.total)}</td>
                    <td className="py-2.5">
                      <Badge variant={STATUS_VARIANT[order.status] || "slate"}>{order.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Best sellers + low stock */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-5">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
            <Flame size={15} className="text-orange" /> Best-Selling Products
          </h3>
          {data.bestSellers.length === 0 ? (
            <p className="text-sm text-slate">No sales data yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {data.bestSellers.map((p) => (
                <div key={p.name} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 truncate text-sm text-ink dark:text-white">{p.name}</span>
                  <div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-orange"
                      style={{ width: `${Math.max(4, (p.revenue / maxBestSeller) * 100)}%` }}
                    />
                  </div>
                  <span className="w-16 shrink-0 text-right text-xs font-medium text-ink dark:text-white">
                    {formatPrice(p.revenue)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-surface p-5">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
            <PackageX size={15} className="text-red-500" /> Low Stock Alerts
          </h3>
          {data.lowStockProducts.length === 0 ? (
            <p className="text-sm text-slate">Everything's well stocked — nothing at or below 5 units.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
              {data.lowStockProducts.map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-2.5">
                  <img src={p.image} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
                  <Link
                    to={`/admin/products/${p.id}/edit`}
                    className="min-w-0 flex-1 truncate text-sm text-ink dark:text-white hover:text-blue"
                  >
                    {p.name}
                  </Link>
                  <Badge variant={p.stock === 0 ? "red" : "orange"}>
                    {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
