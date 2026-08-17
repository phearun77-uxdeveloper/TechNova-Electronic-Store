import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PackageOpen } from "lucide-react";

const STATUS_COLORS = {
  pending: "#f97316",
  paid: "#2563eb",
  shipped: "#06b6d4",
  delivered: "#10b981",
  cancelled: "#64748b",
};

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-lg shadow-ink/10">
      <p className="text-xs font-medium capitalize text-ink dark:text-white">{point.status}</p>
      <p className="text-sm font-bold text-ink dark:text-white">
        {point.count} order{point.count === 1 ? "" : "s"}
      </p>
    </div>
  );
}

export default function OrderStatusChart({ statusCounts, height = 200 }) {
  const entries = Object.entries(statusCounts).map(([status, count]) => ({ status, count }));
  const total = entries.reduce((sum, e) => sum + e.count, 0);

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-8 text-center" style={{ minHeight: height }}>
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate">
          <PackageOpen size={20} />
        </span>
        <p className="text-sm text-slate">No orders yet — statuses will appear here once orders come in.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={entries}
              dataKey="count"
              nameKey="status"
              innerRadius="58%"
              outerRadius="90%"
              paddingAngle={entries.filter((e) => e.count > 0).length > 1 ? 3 : 0}
              strokeWidth={0}
            >
              {entries.map((entry) => (
                <Cell key={entry.status} fill={STATUS_COLORS[entry.status] || "#94a3b8"} fillOpacity={entry.count === 0 ? 0.15 : 1} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <ul className="flex flex-col gap-2.5">
        {entries.map(({ status, count }) => (
          <li key={status} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[status] || "#94a3b8" }}
                aria-hidden="true"
              />
              <span className="capitalize text-ink dark:text-white">{status}</span>
            </span>
            <span className="font-semibold text-ink dark:text-white">{count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
