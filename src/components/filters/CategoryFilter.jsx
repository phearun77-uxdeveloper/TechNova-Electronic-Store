import { CATEGORIES } from "../../constants";
import { classNames } from "../../utils/format";

export default function CategoryFilter({ selected, onChange }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-ink dark:text-white">Category</legend>
      <div className="flex flex-col gap-1">
        <label className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm cursor-pointer hover:bg-blue/5">
          <input
            type="radio"
            name="category"
            checked={selected === "all"}
            onChange={() => onChange("all")}
            className="accent-blue"
          />
          All Categories
        </label>
        {CATEGORIES.map((cat) => (
          <label
            key={cat.id}
            className={classNames(
              "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm cursor-pointer hover:bg-blue/5",
              selected === cat.id && "text-blue font-medium"
            )}
          >
            <input
              type="radio"
              name="category"
              checked={selected === cat.id}
              onChange={() => onChange(cat.id)}
              className="accent-blue"
            />
            {cat.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
