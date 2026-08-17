import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Zap, ShieldCheck } from "lucide-react";
import Button from "../ui/Button";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.35), transparent 40%), radial-gradient(circle at 80% 0%, rgba(6,182,212,0.3), transparent 45%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />

      <div className="container-shell relative grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-cyan">
            <Zap size={13} /> New season lineup is live
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Power your world with
            <span className="text-gradient-brand"> next‑gen tech.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-slate-300 sm:text-lg">
            Laptops, phones, monitors, and gear engineered for creators, gamers, and everyone who refuses to settle for slow.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/shop" size="lg" icon={ArrowRight} iconPosition="right">
              Shop Now
            </Button>
            <Button as={Link} to="/build-your-setup" size="lg" variant="outline" className="!border-white/25 !text-white hover:!border-cyan hover:!text-cyan">
              Build Your Setup
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald" /> 2-year warranty</span>
            <span className="flex items-center gap-1.5"><Cpu size={14} className="text-cyan" /> Latest-gen hardware</span>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="relative mx-auto aspect-square w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-br from-blue/20 to-cyan/10 p-6 backdrop-blur">
            <img
              src="public/technova-image.png"
              alt="Featured TechNova flagship laptop"
              className="h-full w-full rounded-2xl object-cover"
            />
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white text-ink px-5 py-4 shadow-2xl shadow-black/30 animate-fade-up [animation-delay:400ms]">
              <p className="text-xs text-slate">Starting at</p>
              <p className="text-xl font-bold">$199.00</p>
            </div>
            <div className="absolute -top-4 -right-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange text-white text-xs font-bold shadow-xl animate-fade-up [animation-delay:550ms]">
              -20%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
