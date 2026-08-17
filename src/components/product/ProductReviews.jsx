import { useMemo } from "react";
import { ThumbsUp } from "lucide-react";
import StarRating from "../ui/StarRating";

const REVIEWER_NAMES = ["Alex M.", "Jordan K.", "Sam R.", "Priya D.", "Chen W.", "Maria L."];
const REVIEW_TEMPLATES = [
  "Exceeded my expectations for the price. Setup was painless and performance has been rock solid.",
  "Does exactly what it says. Build quality feels premium and it fits my daily workflow well.",
  "Great value pick. A couple of minor quirks but nothing that gets in the way of daily use.",
  "Been using it for a few weeks now — reliable, well made, and support was responsive when I had a question.",
  "Solid upgrade from my last device. Battery life and performance are the standout features.",
];

function buildMockReviews(product) {
  const count = Math.min(5, Math.max(3, product.reviewCount % 5 + 3));
  return Array.from({ length: count }).map((_, i) => ({
    id: `${product.id}-review-${i}`,
    name: REVIEWER_NAMES[(i + product.id.length) % REVIEWER_NAMES.length],
    rating: Math.max(3, Math.min(5, Math.round(product.rating) - (i % 2))),
    date: new Date(Date.now() - (i + 1) * 1000 * 60 * 60 * 24 * (7 + i * 3)).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    text: REVIEW_TEMPLATES[(i + product.id.length) % REVIEW_TEMPLATES.length],
    helpful: 3 + ((i + 2) * 5) % 40,
  }));
}

export default function ProductReviews({ product }) {
  const reviews = useMemo(() => buildMockReviews(product), [product]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-ink dark:text-white">{product.rating.toFixed(1)}</span>
          <span className="text-sm text-slate">/ 5</span>
        </div>
        <StarRating rating={product.rating} showValue={false} size={18} />
        <span className="text-sm text-slate">Based on {product.reviewCount} reviews</span>
      </div>

      <ul className="flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
        {reviews.map((review) => (
          <li key={review.id} className="py-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue/10 text-sm font-semibold text-blue">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink dark:text-white">{review.name}</p>
                  <p className="text-xs text-slate">{review.date}</p>
                </div>
              </div>
              <StarRating rating={review.rating} showValue={false} size={13} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate">{review.text}</p>
            <button className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate hover:text-blue">
              <ThumbsUp size={13} /> Helpful ({review.helpful})
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
