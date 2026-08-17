import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Sun, Moon, ChevronDown, User, LogOut, ExternalLink } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function AdminTopbar({ title, onOpenMobile }) {
  const { theme, toggleTheme } = useTheme();
  const { user, profile, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleSignOut = async () => {
    setOpen(false);
    await signOut();
    showToast("Signed out", "info");
    navigate("/");
  };

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "Admin";

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-4 sm:px-6">
      <button
        onClick={onOpenMobile}
        aria-label="Open admin menu"
        className="p-2 -ml-2 text-ink dark:text-white lg:hidden"
      >
        <Menu size={20} />
      </button>

      <h1 className="truncate text-base font-semibold text-ink dark:text-white">{title}</h1>

      <div className="ml-auto flex items-center gap-1">
        <Link
          to="/"
          className="hidden sm:flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate hover:bg-blue/5 hover:text-blue"
        >
          <ExternalLink size={13} /> View Store
        </Link>
        <button
          onClick={toggleTheme}
          className="p-2 text-ink dark:text-white hover:text-blue rounded-lg"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-2 rounded-lg py-1.5 pl-2 pr-2.5 hover:bg-blue/5"
            aria-expanded={open}
            aria-label="Admin account menu"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue/10 text-sm font-bold text-blue">
              {displayName.charAt(0).toUpperCase()}
            </span>
            <span className="hidden sm:block text-sm font-medium text-ink dark:text-white">{displayName}</span>
            <ChevronDown size={14} className="hidden sm:block text-slate" />
          </button>
          {open && (
            <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 shadow-lg shadow-ink/10 animate-fade-in">
              <p className="truncate px-3 py-2 text-xs text-slate">{profile?.email || user?.email}</p>
              <Link
                to="/admin/settings"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-blue/5 hover:text-blue"
              >
                <User size={14} /> Admin Profile
              </Link>
              <button
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-500 hover:bg-red-500/5"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
