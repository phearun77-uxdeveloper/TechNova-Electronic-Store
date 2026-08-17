import { BRANDS } from "../../constants";

export default function BrandFilter({ selected = [], onToggle }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-ink dark:text-white">Brand</legend>
      <div className="flex flex-col gap-1 max-h-56 overflow-y-auto pr-1">
        {BRANDS.map((brand) => (
          <label
            key={brand}
            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm cursor-pointer hover:bg-blue/5"
          >
            <input
              type="checkbox"
              checked={selected.includes(brand)}
              onChange={() => onToggle(brand)}
              className="accent-blue rounded"
            />
            {brand}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
