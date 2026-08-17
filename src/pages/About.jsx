import { Link } from "react-router-dom";
import { Cpu, Target, Users, Award, ArrowRight, ShieldCheck, Truck, Sparkles } from "lucide-react";
import Button from "../components/ui/Button";

const STATS = [
  { label: "Products curated", value: "40+" },
  { label: "Categories covered", value: "8" },
  { label: "Customers served", value: "12,000+" },
  { label: "Avg. rating", value: "4.6/5" },
];

const VALUES = [
  {
    icon: Target,
    title: "Curated, not crowded",
    description: "We hand-pick every product on TechNova instead of listing everything under the sun — fewer, better choices.",
  },
  {
    icon: ShieldCheck,
    title: "Honest specs, no fluff",
    description: "What's on the spec sheet is what you get. No inflated numbers, no marketing-speak standing in for real detail.",
  },
  {
    icon: Users,
    title: "Built around the buyer",
    description: "Comparison tools, a setup builder, and real filters — designed for people who actually research before they buy.",
  },
  {
    icon: Award,
    title: "Stand behind what we sell",
    description: "2-year warranty and 30-day returns on everything, because confidence in a product should be table stakes.",
  },
];

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle at 15% 15%, rgba(37,99,235,0.35), transparent 45%)",
          }}
          aria-hidden="true"
        />
        <div className="container-shell relative py-16 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-cyan">
            <Cpu size={13} /> Our story
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">
            Technology retail, <span className="text-gradient-brand">built the way we'd want to shop.</span>
          </h1>
          <p className="mt-5 max-w-xl text-slate-300">
            TechNova started with a simple frustration: too many electronics stores bury real specs under marketing copy.
            We built the store we wished existed — clear information, honest comparisons, and gear that's actually worth owning.
          </p>
        </div>
      </section>

      <section className="container-shell py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="card-surface p-5 text-center">
              <p className="text-2xl font-bold text-blue sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-slate">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900/40 py-14 sm:py-16">
        <div className="container-shell">
          <div className="mx-auto mb-10 max-w-xl text-center">
            <h2 className="text-2xl font-bold text-ink dark:text-white sm:text-3xl">What we care about</h2>
            <p className="mt-2 text-sm text-slate">The principles behind every product we list.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card-surface flex gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-semibold text-ink dark:text-white">{title}</h3>
                  <p className="mt-1.5 text-sm text-slate">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-14 sm:py-16">
        <div className="card-surface flex flex-col items-center gap-4 p-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue">
            <Sparkles size={22} />
          </span>
          <h2 className="text-xl font-bold text-ink dark:text-white sm:text-2xl">Ready to find your next upgrade?</h2>
          <p className="max-w-md text-sm text-slate">
            Browse the full catalog or let us know what you're building toward — we're happy to help.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button as={Link} to="/shop" icon={ArrowRight} iconPosition="right">
              Shop Now
            </Button>
            <Button as={Link} to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-slate">
            <Truck size={13} /> Free shipping over $100 · 2-year warranty · 30-day returns
          </p>
        </div>
      </section>
    </div>
  );
}
