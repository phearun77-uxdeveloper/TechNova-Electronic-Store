import { useState } from "react";
import { Link } from "react-router-dom";
import { KeyRound, Mail, CheckCircle2 } from "lucide-react";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function ForgotPassword() {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await sendPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(err.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-shell flex min-h-[70vh] items-center justify-center py-12">
      <div className="card-surface w-full max-w-sm p-6 sm:p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue">
            <KeyRound size={22} />
          </span>
          <h1 className="mt-4 text-xl font-bold text-ink dark:text-white">Reset your password</h1>
          <p className="mt-1 text-sm text-slate">We'll email you a link to reset it.</p>
        </div>

        {sent ? (
          <p className="flex items-center gap-2 rounded-lg bg-emerald/10 px-3 py-3 text-sm text-emerald">
            <CheckCircle2 size={16} className="shrink-0" /> Check your inbox for a password reset link.
          </p>
        ) : (
          <>
            {error && (
              <p className="mb-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500" role="alert">
                {error}
              </p>
            )}
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-slate">Email</span>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 py-2.5 pl-9 pr-3 text-sm focus-visible:outline-blue"
                    placeholder="you@email.com"
                  />
                </div>
              </label>
              <Button type="submit" size="lg" isLoading={loading}>
                Send Reset Link
              </Button>
            </form>
          </>
        )}

        <p className="mt-6 text-center text-sm text-slate">
          Remembered it?{" "}
          <Link to="/login" className="font-semibold text-blue hover:text-blue-dark">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
