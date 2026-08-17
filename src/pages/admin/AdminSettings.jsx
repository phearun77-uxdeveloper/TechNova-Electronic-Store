import { useEffect, useState } from "react";
import { Store, User, Lock, Save } from "lucide-react";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { fetchStoreSettings, updateStoreSettings } from "../../services/settingsApi";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function AdminSettings() {
  const { user, profile, updatePassword } = useAuth();
  const { showToast } = useToast();

  const [settings, setSettings] = useState(null);
  const [savingStore, setSavingStore] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    fetchStoreSettings().then(setSettings);
  }, []);

  const onSaveStore = async (e) => {
    e.preventDefault();
    setSavingStore(true);
    try {
      const updated = await updateStoreSettings({
        store_name: settings.store_name,
        support_email: settings.support_email,
        support_phone: settings.support_phone,
        address: settings.address,
      });
      setSettings(updated);
      showToast("Store settings saved", "success");
    } catch (err) {
      showToast(err.message || "Failed to save settings", "warning");
    } finally {
      setSavingStore(false);
    }
  };

  const onChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast("Password must be at least 6 characters", "warning");
      return;
    }
    setSavingPassword(true);
    try {
      await updatePassword(newPassword);
      setNewPassword("");
      showToast("Password updated", "success");
    } catch (err) {
      showToast(err.message || "Failed to update password", "warning");
    } finally {
      setSavingPassword(false);
    }
  };

  if (!settings) return <LoadingSpinner label="Loading settings..." />;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={onSaveStore} className="card-surface flex flex-col gap-4 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-semibold text-ink dark:text-white">
          <Store size={17} className="text-blue" /> Store Settings
        </h2>
        <p className="text-xs text-slate">Shown publicly on the storefront's Contact page.</p>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Store name</span>
          <input
            value={settings.store_name}
            onChange={(e) => setSettings((s) => ({ ...s, store_name: e.target.value }))}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Support email</span>
          <input
            type="email"
            value={settings.support_email}
            onChange={(e) => setSettings((s) => ({ ...s, support_email: e.target.value }))}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Support phone</span>
          <input
            value={settings.support_phone}
            onChange={(e) => setSettings((s) => ({ ...s, support_phone: e.target.value }))}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Address</span>
          <textarea
            rows={2}
            value={settings.address}
            onChange={(e) => setSettings((s) => ({ ...s, address: e.target.value }))}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>
        <Button type="submit" icon={Save} isLoading={savingStore} className="self-start">
          Save Store Settings
        </Button>
      </form>

      <div className="flex flex-col gap-6">
        <div className="card-surface flex flex-col gap-4 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-semibold text-ink dark:text-white">
            <User size={17} className="text-blue" /> Admin Profile
          </h2>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue/10 text-xl font-bold text-blue">
              {(profile?.full_name || user?.email || "A").charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="font-medium text-ink dark:text-white">{profile?.full_name || "Admin"}</p>
              <p className="text-sm text-slate">{profile?.email || user?.email}</p>
            </div>
          </div>
        </div>

        <form onSubmit={onChangePassword} className="card-surface flex flex-col gap-4 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-semibold text-ink dark:text-white">
            <Lock size={17} className="text-blue" /> Change Password
          </h2>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate">New password</span>
            <input
              type="password"
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
            />
          </label>
          <Button type="submit" variant="outline" isLoading={savingPassword} className="self-start">
            Update Password
          </Button>
        </form>
      </div>
    </div>
  );
}
