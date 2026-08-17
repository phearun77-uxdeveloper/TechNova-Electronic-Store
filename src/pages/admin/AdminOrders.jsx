import { useCallback, useEffect, useState } from "react";
import { ClipboardList, Eye, RefreshCw, AlertTriangle } from "lucide-react";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import { fetchAllOrders, updateOrderStatus } from "../../services/ordersApi";
import { formatPrice } from "../../utils/format";
import { useToast } from "../../context/ToastContext";

const STATUS_OPTIONS = ["pending", "paid", "shipped", "delivered", "cancelled"];
const STATUS_VARIANT = {
  pending: "orange",
  paid: "blue",
  shipped: "cyan",
  delivered: "emerald",
  cancelled: "slate",
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeOrder, setActiveOrder] = useState(null);
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusChange = async (orderId, status) => {
    const prev = orders;
    setOrders((list) => list.map((o) => (o.id === orderId ? { ...o, status } : o)));
    if (activeOrder?.id === orderId) setActiveOrder((o) => ({ ...o, status }));
    try {
      await updateOrderStatus(orderId, status);
      showToast("Order status updated", "success");
    } catch (err) {
      setOrders(prev);
      showToast(err.message || "Failed to update order", "warning");
    }
  };

  if (loading) return <LoadingSpinner label="Loading orders..." />;

  if (error) {
    return (
      <div className="card-surface flex flex-col items-center gap-3 p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <AlertTriangle size={22} />
        </span>
        <h3 className="font-semibold text-ink dark:text-white">Couldn't load orders</h3>
        <p className="max-w-sm text-sm text-slate">{error}</p>
        <Button icon={RefreshCw} onClick={load} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="No orders yet"
        description="Orders placed by customers on the storefront will show up here."
      />
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-slate">{orders.length} orders</p>
        <Button icon={RefreshCw} variant="outline" size="sm" onClick={load}>
          Refresh
        </Button>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs uppercase tracking-wider text-slate">
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-3 font-mono text-xs text-slate">#{order.id.slice(0, 8)}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink dark:text-white">
                    {order.customer?.full_name || "Unknown"}
                  </p>
                  <p className="text-xs text-slate">{order.customer?.email || "—"}</p>
                </td>
                <td className="px-4 py-3 text-slate">{new Date(order.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-slate">{(order.order_items || []).length} items</td>
                <td className="px-4 py-3 font-medium text-ink dark:text-white">{formatPrice(order.total)}</td>
                <td className="px-4 py-3">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-2 py-1.5 text-xs focus-visible:outline-blue"
                    aria-label={`Update status for order ${order.id.slice(0, 8)}`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setActiveOrder(order)}
                    aria-label={`View order ${order.id.slice(0, 8)}`}
                    className="rounded-lg p-1.5 text-slate hover:bg-blue/10 hover:text-blue"
                  >
                    <Eye size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={!!activeOrder}
        onClose={() => setActiveOrder(null)}
        title={activeOrder ? `Order #${activeOrder.id.slice(0, 8)}` : ""}
        maxWidth="max-w-lg"
      >
        {activeOrder && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-ink dark:text-white">
                  {activeOrder.customer?.full_name || "Unknown customer"}
                </p>
                <p className="text-xs text-slate">{activeOrder.customer?.email}</p>
                <p className="mt-1 text-xs text-slate">{new Date(activeOrder.created_at).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={STATUS_VARIANT[activeOrder.status] || "slate"}>{activeOrder.status}</Badge>
                <select
                  value={activeOrder.status}
                  onChange={(e) => handleStatusChange(activeOrder.id, e.target.value)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-2 py-1.5 text-xs focus-visible:outline-blue"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <ul className="divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800">
              {(activeOrder.order_items || []).map((item) => (
                <li key={item.id} className="flex items-center justify-between px-3 py-2.5 text-sm">
                  <span className="text-ink dark:text-white">
                    {item.quantity} × {item.product_name}
                  </span>
                  <span className="font-medium text-ink dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between text-slate">
                <span>Subtotal</span>
                <span>{formatPrice(activeOrder.subtotal)}</span>
              </div>
              {activeOrder.discount_amount > 0 && (
                <div className="flex justify-between text-emerald">
                  <span>Discount {activeOrder.coupon_code ? `(${activeOrder.coupon_code})` : ""}</span>
                  <span>-{formatPrice(activeOrder.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate">
                <span>Shipping</span>
                <span>{activeOrder.shipping === 0 ? "Free" : formatPrice(activeOrder.shipping)}</span>
              </div>
              <div className="flex justify-between text-slate">
                <span>Tax</span>
                <span>{formatPrice(activeOrder.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-2 text-base font-bold text-ink dark:text-white">
                <span>Total</span>
                <span>{formatPrice(activeOrder.total)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
