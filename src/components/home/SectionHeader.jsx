import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeader({ eyebrow, title, description, linkTo, linkLabel = "View all" }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-blue">{eyebrow}</p>}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink dark:text-white">{title}</h2>
        {description && <p className="mt-1.5 max-w-lg text-sm text-slate">{description}</p>}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue hover:text-blue-dark"
        >
          {linkLabel} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
