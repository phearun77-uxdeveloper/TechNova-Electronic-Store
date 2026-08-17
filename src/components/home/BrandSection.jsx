import { BRANDS } from "../../constants";
import SectionHeader from "./SectionHeader";

export default function BrandSection() {
  const loopBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="py-14 sm:py-16 bg-white dark:bg-slate-900/40 overflow-hidden">
      <div className="container-shell">
        <SectionHeader eyebrow="Trusted by" title="Popular Brands" description="We stock hardware from the manufacturers builders trust most." />
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white dark:from-slate-900/40 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white dark:from-slate-900/40 to-transparent z-10" />
        <div className="flex w-max animate-marquee gap-4 px-4">
          {loopBrands.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-mist dark:bg-slate-800 font-display text-lg font-bold text-slate"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
