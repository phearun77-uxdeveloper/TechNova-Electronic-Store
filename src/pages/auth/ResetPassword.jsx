import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Lock } from "lucide-react";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function ResetPassword() {
  const { updatePassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirm) {
      setError("Passwords don't match");
      return;
    }
    setLoading(true);
    try {
      await updatePassword(password);
      showToast("Password updated — you're signed in.", "success");
      navigate("/profile");
    } catch (err) {
      setError(err.message || "Failed to update password. The reset link may have expired.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-shell flex min-h-[70vh] items-center justify-center py-12">
      <div className="card-surface w-full max-w-sm p-6 sm:p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue">
            <ShieldCheck size={22} />
          </span>
          <h1 className="mt-4 text-xl font-bold text-ink dark:text-white">Set a new password</h1>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate">New password</span>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 py-2.5 pl-9 pr-3 text-sm focus-visible:outline-blue"
              />
            </div>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate">Confirm new password</span>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
              <input
                type="password"
                required
                minLength={6}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 py-2.5 pl-9 pr-3 text-sm focus-visible:outline-blue"
              />
            </div>
          </label>
          <Button type="submit" size="lg" isLoading={loading}>
            Update Password
          </Button>
        </form>
      </div>
    </div>
  );
}
