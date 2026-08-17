import { useEffect, useState, useCallback } from "react";
import { Users, ShieldCheck } from "lucide-react";
import Badge from "../../components/ui/Badge";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import { fetchCustomers, updateCustomerRole } from "../../services/customersApi";
import { formatPrice } from "../../utils/format";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState(null);
  const { user } = useAuth();
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setCustomers(await fetchCustomers());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleRole = async (customer) => {
    if (customer.id === user.id) {
      showToast("You can't change your own role here", "warning");
      return;
    }
    const nextRole = customer.role === "admin" ? "customer" : "admin";
    if (!window.confirm(`${nextRole === "admin" ? "Grant" : "Revoke"} admin access for ${customer.email}?`)) return;
    try {
      await updateCustomerRole(customer.id, nextRole);
      showToast(`${customer.email} is now ${nextRole === "admin" ? "an admin" : "a customer"}`, "success");
      load();
    } catch (err) {
      showToast(err.message || "Failed to update role", "warning");
    }
  };

  if (!customers) return <LoadingSpinner label="Loading customers..." />;

  if (customers.length === 0) {
    return <EmptyState icon={Users} title="No customers yet" description="Signed-up customers will appear here." />;
  }

  return (
    <div>
      <p className="mb-5 text-sm text-slate">{customers.length} registered customers</p>
      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs uppercase tracking-wider text-slate">
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3">Total Spent</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink dark:text-white">{c.full_name || "—"}</p>
                  <p className="text-xs text-slate">{c.email}</p>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={c.role === "admin" ? "emerald" : "slate"}>
                    {c.role === "admin" && <ShieldCheck size={11} />} {c.role}
                  </Badge>
                </td>
                <td className="px-4 py-3">{c.orderCount}</td>
                <td className="px-4 py-3 font-medium text-ink dark:text-white">{formatPrice(c.totalSpent)}</td>
                <td className="px-4 py-3 text-slate">{new Date(c.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => toggleRole(c)}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate hover:border-blue hover:text-blue"
                  >
                    {c.role === "admin" ? "Revoke Admin" : "Make Admin"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
