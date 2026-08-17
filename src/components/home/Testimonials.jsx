import { Quote } from "lucide-react";
import SectionHeader from "./SectionHeader";
import StarRating from "../ui/StarRating";

const TESTIMONIALS = [
  {
    name: "Dara Chan",
    role: "Product Designer",
    quote:
      "The AeroBook 14 replaced both my work laptop and my personal machine. Build quality feels genuinely premium, not just marketed that way.",
    rating: 5,
  },
  {
    name: "Marcus Webb",
    role: "Software Engineer",
    quote:
      "Ordered a full setup through the Build Your Setup tool. Everything arrived together and just worked — saved me hours of research.",
    rating: 5,
  },
  {
    name: "Sofia Reyes",
    role: "Streamer & Content Creator",
    quote:
      "Flash sale pricing on the Blaze 15 was unbeatable. Customer support answered my stock question in minutes.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="container-shell py-14 sm:py-16">
      <SectionHeader eyebrow="Customer stories" title="What People Are Saying" />
      <div className="grid gap-5 sm:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="card-surface flex flex-col gap-4 p-6">
            <Quote className="text-blue/30" size={28} aria-hidden="true" />
            <blockquote className="flex-1 text-sm leading-relaxed text-slate">"{t.quote}"</blockquote>
            <StarRating rating={t.rating} showValue={false} size={14} />
            <figcaption>
              <p className="text-sm font-semibold text-ink dark:text-white">{t.name}</p>
              <p className="text-xs text-slate">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
