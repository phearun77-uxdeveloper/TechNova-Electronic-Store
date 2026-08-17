import { Star } from "lucide-react";
import { classNames } from "../../utils/format";

export default function StarRating({ rating = 0, size = 14, showValue = true, reviewCount, className = "" }) {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div className={classNames("flex items-center gap-1.5", className)} aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center" role="img" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= rounded;
          const half = !filled && i + 0.5 === rounded;
          return (
            <Star
              key={i}
              size={size}
              className={classNames(
                filled || half ? "fill-orange text-orange" : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
              )}
            />
          );
        })}
      </div>
      {showValue && <span className="text-xs font-medium text-slate">{rating.toFixed(1)}</span>}
      {typeof reviewCount === "number" && <span className="text-xs text-slate">({reviewCount})</span>}
    </div>
  );
}
