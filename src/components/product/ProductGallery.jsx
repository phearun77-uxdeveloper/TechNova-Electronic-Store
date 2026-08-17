import { useState } from "react";
import { classNames } from "../../utils/format";

export default function ProductGallery({ images = [], name }) {
  const [active, setActive] = useState(0);
  const gallery = images.length ? images : ["https://placehold.co/700x700/0F172A/FFFFFF?text=TechNova"];

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-mist dark:bg-slate-800 card-surface">
        <img
          src={gallery[active]}
          alt={`${name} — view ${active + 1}`}
          className="h-full w-full object-cover animate-fade-in"
          key={active}
        />
      </div>
      {gallery.length > 1 && (
        <div className="flex gap-2 overflow-x-auto scrollbar-none" role="tablist" aria-label="Product images">
          {gallery.map((src, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={active === i}
              aria-label={`View image ${i + 1}`}
              onClick={() => setActive(i)}
              className={classNames(
                "h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                active === i ? "border-blue" : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
