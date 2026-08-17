import { Star } from "lucide-react";

const OPTIONS = [4, 3, 2, 1];

export default function RatingFilter({ selected, onChange }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-ink dark:text-white">Rating</legend>
      <div className="flex flex-col gap-1">
        <label className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm cursor-pointer hover:bg-blue/5">
          <input type="radio" name="rating" checked={selected === 0} onChange={() => onChange(0)} className="accent-blue" />
          Any Rating
        </label>
        {OPTIONS.map((min) => (
          <label key={min} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm cursor-pointer hover:bg-blue/5">
            <input
              type="radio"
              name="rating"
              checked={selected === min}
              onChange={() => onChange(min)}
              className="accent-blue"
            />
            <span className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className={i < min ? "fill-orange text-orange" : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"}
                />
              ))}
            </span>
            & up
          </label>
        ))}
      </div>
    </fieldset>
  );
}
