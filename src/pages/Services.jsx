import { Link } from "react-router-dom";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Wrench,
  Headset,
  Building2,
  Recycle,
  ArrowRight,
} from "lucide-react";
import Button from "../components/ui/Button";

const SERVICES = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Every order over $100 ships free, with tracked delivery and real-time updates from checkout to your door.",
  },
  {
    icon: ShieldCheck,
    title: "2-Year Warranty",
    description: "Every product we sell is backed by a 2-year warranty covering manufacturing defects, no extra cost.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description: "Changed your mind, or it's just not the right fit? Return it within 30 days for a full refund — no restocking fee.",
  },
  {
    icon: Wrench,
    title: "Build Your Setup",
    description: "Not sure what goes together? Use our setup builder to assemble a complete desk configuration, priced as you go.",
  },
  {
    icon: Headset,
    title: "Tech Support",
    description: "Real answers from people who know the products — pre-purchase advice or post-purchase troubleshooting.",
  },
  {
    icon: Building2,
    title: "Business Accounts",
    description: "Bulk pricing, invoicing, and a dedicated account contact for teams outfitting an office or studio.",
  },
  {
    icon: Recycle,
    title: "Trade-In Program",
    description: "Trade in eligible devices toward your next purchase — we'll quote a value before you commit to anything.",
  },
];

export default function Services() {
  return (
    <div>
      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="container-shell text-center">
          <h1 className="font-display text-3xl font-bold sm:text-5xl">Services built around the purchase</h1>
          <p className="mx-auto mt-5 max-w-xl text-slate-300">
            Buying the right tech is only half the job — here's everything we do to make owning it easier too.
          </p>
        </div>
      </section>

      <section className="container-shell py-14 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card-surface flex flex-col gap-4 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="font-semibold text-ink dark:text-white">{title}</h3>
                <p className="mt-1.5 text-sm text-slate">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell pb-14 sm:pb-16">
        <div className="card-surface flex flex-col items-center gap-4 p-10 text-center">
          <h2 className="text-xl font-bold text-ink dark:text-white sm:text-2xl">Have a specific need?</h2>
          <p className="max-w-md text-sm text-slate">
            Business accounts, trade-ins, or a setup you'd like help planning — reach out and we'll sort it out.
          </p>
          <Button as={Link} to="/contact" icon={ArrowRight} iconPosition="right">
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}
