import { Link } from "react-router-dom";
import { Cpu, Share2, Send, Rss, PlayCircle, Mail } from "lucide-react";
import { CATEGORIES } from "../../constants";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", to: "/shop" },
      { label: "Deals & Flash Sale", to: "/deals" },
      { label: "Compare Products", to: "/compare" },
      { label: "Build Your Setup", to: "/build-your-setup" },
    ],
  },
  {
    title: "Categories",
    links: CATEGORIES.slice(0, 5).map((c) => ({ label: c.label, to: `/shop?category=${c.id}` })),
  },
  {
    title: "Support",
    links: [
      { label: "Track Order", to: "/profile" },
      { label: "Shipping Info", to: "/" },
      { label: "Returns", to: "/" },
      { label: "Warranty", to: "/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-ink">
      <div className="container-shell py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue to-cyan text-white">
                <Cpu size={18} />
              </span>
              <span className="font-display text-lg font-bold">
                Tech<span className="text-blue">Nova</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-slate">
              Premium electronics for people who build, create, and play. Curated tech, honest specs, fast checkout.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Share2, Send, Rss, PlayCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 text-slate hover:border-blue hover:text-blue transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink dark:text-white">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-slate hover:text-blue transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-semibold text-ink dark:text-white">Stay Updated</h3>
            <p className="mt-4 text-sm text-slate">Get deals and new arrivals in your inbox.</p>
            <form
              className="mt-3 flex items-center gap-2"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Footer newsletter signup"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="relative flex-1">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 py-2 pl-8 pr-2 text-xs focus-visible:outline-blue"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-blue px-3 py-2 text-xs font-semibold text-white hover:bg-blue-dark"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-6 sm:flex-row">
          <p className="text-xs text-slate">© {new Date().getFullYear()} TechNova Electronics Store. All rights reserved.</p>
          <p className="text-xs text-slate">Built as a portfolio project — mock data, no real transactions.</p>
        </div>
      </div>
    </footer>
  );
}
