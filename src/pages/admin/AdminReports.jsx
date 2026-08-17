import { useCallback, useEffect, useState } from "react";
import { DollarSign, ShoppingBag, TrendingUp, PieChart, AlertTriangle, RefreshCw, LayoutGrid } from "lucide-react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { fetchReportsData, RANGE_OPTIONS } from "../../services/reportsApi";
import { formatPrice } from "../../utils/format";
import { classNames } from "../../utils/format";

const STATUS_VARIANT = {
  pending: "orange",
  paid: "blue",
  shipped: "cyan",
  delivered: "emerald",
  cancelled: "slate",
};

export default function AdminReports() {
  const [range, setRange] = useState("30d");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (r) => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchReportsData(r));
    } catch (err) {
      setError(err.message || "Failed to load reports");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(range);
  }, [range, load]);

  const maxPeriod = Math.max(1, ...(data?.revenueByPeriod || []).map((m) => m.revenue));
  const maxProductRevenue = Math.max(1, ...(data?.topProducts || []).map((p) => p.revenue));
  const maxCategoryRevenue = Math.max(1, ...(data?.salesByCategory || []).map((c) => c.revenue));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {RANGE_OPTIONS.map((opt) => (
            <Button
              key={opt.value}
              size="sm"
              variant={range === opt.value ? "primary" : "outline"}
              onClick={() => setRange(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
        <Button icon={RefreshCw} variant="ghost" size="sm" onClick={() => load(range)}>
          Refresh
        </Button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading reports..." />
      ) : error ? (
        <div className="card-surface flex flex-col items-center gap-3 p-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
            <AlertTriangle size={22} />
          </span>
          <h3 className="font-semibold text-ink dark:text-white">Couldn't load reports</h3>
          <p className="max-w-sm text-sm text-slate">{error}</p>
          <Button icon={RefreshCw} onClick={() => load(range)} variant="outline">
            Try Again
          </Button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card-surface flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                <DollarSign size={20} />
              </span>
              <div>
                <p className="text-lg font-bold text-ink dark:text-white">{formatPrice(data.totalRevenue)}</p>
                <p className="text-xs text-slate">Total Revenue</p>
              </div>
            </div>
            <div className="card-surface flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue/10 text-blue">
                <ShoppingBag size={20} />
              </span>
              <div>
                <p className="text-lg font-bold text-ink dark:text-white">{data.totalOrders}</p>
                <p className="text-xs text-slate">Total Orders</p>
              </div>
            </div>
            <div className="card-surface flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange">
                <TrendingUp size={20} />
              </span>
              <div>
                <p className="text-lg font-bold text-ink dark:text-white">{formatPrice(data.avgOrderValue)}</p>
                <p className="text-xs text-slate">Avg. Order Value</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-surface p-5">
              <h3 className="mb-5 text-sm font-semibold text-ink dark:text-white">
                Revenue — {RANGE_OPTIONS.find((o) => o.value === range)?.label}
              </h3>
              {data.revenueByPeriod.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate">No orders in this period.</p>
              ) : (
                <div className="flex items-end gap-2 h-44 overflow-x-auto">
                  {data.revenueByPeriod.map((p) => (
                    <div key={p.key} className="flex flex-1 min-w-[28px] flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-blue to-cyan transition-all"
                        style={{ height: `${Math.max(6, (p.revenue / maxPeriod) * 100)}%` }}
                        title={formatPrice(p.revenue)}
                      />
                      <span className="whitespace-nowrap text-[10px] text-slate">{p.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card-surface p-5">
              <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
                <PieChart size={15} className="text-blue" /> Orders by Status
              </h3>
              {Object.keys(data.statusCounts).length === 0 ? (
                <p className="text-sm text-slate">No order data in this period.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {Object.entries(data.statusCounts).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                      <Badge variant={STATUS_VARIANT[status] || "slate"}>{status}</Badge>
                      <span className="text-sm font-medium text-ink dark:text-white">{count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="card-surface p-5">
            <h3 className="mb-5 text-sm font-semibold text-ink dark:text-white">Top Products by Revenue</h3>
            {data.topProducts.length === 0 ? (
              <p className="text-sm text-slate">No sales data in this period.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {data.topProducts.map((p) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <span className="w-40 shrink-0 truncate text-sm text-ink dark:text-white">{p.name}</span>
                    <div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-2 rounded-full bg-cyan"
                        style={{ width: `${Math.max(4, (p.revenue / maxProductRevenue) * 100)}%` }}
                      />
                    </div>
                    <span className="w-20 shrink-0 text-right text-sm font-medium text-ink dark:text-white">
                      {formatPrice(p.revenue)}
                    </span>
                    <span className="w-16 shrink-0 text-right text-xs text-slate">{p.units} sold</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card-surface p-5">
            <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-ink dark:text-white">
              <LayoutGrid size={15} className="text-blue" /> Sales by Category
            </h3>
            {data.salesByCategory.length === 0 ? (
              <p className="text-sm text-slate">No sales data in this period.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {data.salesByCategory.map((c) => (
                  <div key={c.id} className="flex items-center gap-3">
                    <span className="w-32 shrink-0 truncate text-sm text-ink dark:text-white">{c.label}</span>
                    <div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={classNames("h-2 rounded-full bg-emerald")}
                        style={{ width: `${Math.max(4, (c.revenue / maxCategoryRevenue) * 100)}%` }}
                      />
                    </div>
                    <span className="w-20 shrink-0 text-right text-sm font-medium text-ink dark:text-white">
                      {formatPrice(c.revenue)}
                    </span>
                    <span className="w-16 shrink-0 text-right text-xs text-slate">{c.units} sold</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
