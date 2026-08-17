import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import Button from "../components/ui/Button";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { fetchStoreSettings } from "../services/settingsApi";
import { submitContactMessage } from "../services/contactApi";
import { useToast } from "../context/ToastContext";

export default function Contact() {
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    fetchStoreSettings()
      .then(setSettings)
      .catch(() => setSettings(false));
  }, []);

  const updateField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await submitContactMessage(form);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      showToast("Message sent — we'll get back to you soon.", "success");
    } catch (err) {
      showToast(err.message || "Failed to send message", "warning");
    } finally {
      setSending(false);
    }
  };

  const info = [
    { icon: Mail, label: "Email", value: settings?.support_email },
    { icon: Phone, label: "Phone", value: settings?.support_phone },
    { icon: MapPin, label: "Address", value: settings?.address },
  ];

  return (
    <div className="container-shell py-10 sm:py-14">
      <div className="mb-10 text-center">
        <h1 className="text-2xl font-bold text-ink dark:text-white sm:text-3xl">Get in Touch</h1>
        <p className="mt-2 text-sm text-slate">Questions about an order, a product, or a bulk purchase — we're here.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          {settings === null ? (
            <LoadingSpinner label="Loading contact info..." />
          ) : (
            info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card-surface flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate">{label}</p>
                  <p className="mt-1 text-sm font-medium text-ink dark:text-white">
                    {value || "TechNova Electronics Store"}
                  </p>
                </div>
              </div>
            ))
          )}
          <div className="card-surface p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate">Hours</p>
            <p className="mt-1 text-sm text-ink dark:text-white">Mon – Fri, 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        <div className="card-surface p-6 sm:p-8">
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald">
                <CheckCircle2 size={28} />
              </span>
              <h2 className="text-lg font-semibold text-ink dark:text-white">Message sent</h2>
              <p className="max-w-sm text-sm text-slate">
                Thanks for reaching out — we typically reply within one business day.
              </p>
              <Button variant="outline" onClick={() => setSent(false)}>
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-slate">Name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2.5 text-sm focus-visible:outline-blue"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-slate">Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2.5 text-sm focus-visible:outline-blue"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-slate">Subject</span>
                <input
                  value={form.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder="What's this about?"
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2.5 text-sm focus-visible:outline-blue"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-slate">Message</span>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2.5 text-sm focus-visible:outline-blue"
                />
              </label>
              <Button type="submit" size="lg" icon={Send} isLoading={sending} className="self-start">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
