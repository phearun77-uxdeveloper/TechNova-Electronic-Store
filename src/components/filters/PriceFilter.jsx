import { formatCompactPrice } from "../../utils/format";

const PRICE_MAX = 4200;

export default function PriceFilter({ value, onChange }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-ink dark:text-white">Price Range</h3>
      <input
        type="range"
        min={0}
        max={PRICE_MAX}
        step={50}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue"
        aria-label="Maximum price"
      />
      <div className="mt-2 flex items-center justify-between text-xs text-slate">
        <span>{formatCompactPrice(0)}</span>
        <span className="font-semibold text-blue">Up to {formatCompactPrice(value)}</span>
        <span>{formatCompactPrice(PRICE_MAX)}</span>
      </div>
    </div>
  );
}

export { PRICE_MAX };
