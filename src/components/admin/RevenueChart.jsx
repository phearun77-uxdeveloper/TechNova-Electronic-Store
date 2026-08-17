import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCompactPrice, formatPrice } from "../../utils/format";

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-lg shadow-ink/10">
      <p className="text-xs font-medium text-slate">{point.fullLabel || point.label}</p>
      <p className="text-sm font-bold text-ink dark:text-white">{formatPrice(point.revenue)}</p>
    </div>
  );
}

export default function RevenueChart({ data, height = 256 }) {
  return (
    // Fixed pixel height on this wrapper is required — ResponsiveContainer
    // fills its parent at 100%, and percentage heights only resolve when
    // an ancestor has a concrete (non-percentage) height.
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-slate-800" />
          <XAxis
            dataKey="label"
            tick={{ fill: "currentColor", fontSize: 11 }}
            className="text-slate"
            axisLine={{ stroke: "currentColor" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "currentColor", fontSize: 11 }}
            className="text-slate"
            axisLine={false}
            tickLine={false}
            width={56}
            tickFormatter={(v) => formatCompactPrice(v)}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "currentColor", className: "text-blue/5" }} />
          <defs>
            <linearGradient id="revenueBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <Bar dataKey="revenue" fill="url(#revenueBarGradient)" radius={[6, 6, 0, 0]} maxBarSize={56} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
