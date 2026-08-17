import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import Button from "../ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="container-shell pb-14 sm:pb-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue to-cyan px-6 py-12 text-center text-white sm:px-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />
        <div className="relative">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
            <Mail size={22} />
          </span>
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold">Get the drop on new tech</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/85">
            Join our list for early access to product launches, flash sales, and member-only pricing.
          </p>

          {submitted ? (
            <p className="mt-6 flex items-center justify-center gap-2 font-semibold">
              <CheckCircle2 size={18} /> You're subscribed — welcome to TechNova.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 focus-visible:outline-white"
              />
              <Button type="submit" variant="secondary" className="!bg-white !text-blue hover:!bg-white/90 shrink-0">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
