import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { X, Cpu, ChevronRight, User, LayoutDashboard, LogOut, LogIn } from "lucide-react";
import { NAV_LINKS, CATEGORIES } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function MobileMenu({ isOpen, onClose }) {
  const { user, isAdmin, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSignOut = async () => {
    onClose();
    await signOut();
    showToast("Signed out", "info");
    navigate("/");
  };

  return createPortal(
    <div className="fixed inset-0 z-[95] lg:hidden animate-fade-in">
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <nav
        className="absolute left-0 top-0 h-full w-[82%] max-w-xs bg-white dark:bg-ink overflow-y-auto shadow-2xl animate-fade-up"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue to-cyan text-white">
              <Cpu size={16} />
            </span>
            <span className="font-display font-bold">TechNova</span>
          </Link>
          <button onClick={onClose} aria-label="Close menu" className="p-2 text-slate hover:text-ink dark:hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <ul className="flex flex-col gap-1 mb-6">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-blue/5 hover:text-blue"
                >
                  {link.label}
                  <ChevronRight size={16} className="text-slate" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate">Categories</p>
          <ul className="flex flex-col gap-1">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/shop?category=${cat.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm hover:bg-blue/5 hover:text-blue"
                >
                  {cat.label}
                  <ChevronRight size={16} className="text-slate" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="px-3 mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-slate">Account</p>
          <ul className="flex flex-col gap-1">
            {user ? (
              <>
                <li>
                  <Link
                    to="/profile"
                    onClick={onClose}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-blue/5 hover:text-blue"
                  >
                    <User size={16} /> Profile
                  </Link>
                </li>
                {isAdmin && (
                  <li>
                    <Link
                      to="/admin/dashboard"
                      onClick={onClose}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-blue/5 hover:text-blue"
                    >
                      <LayoutDashboard size={16} /> Admin Dashboard
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-red-500 hover:bg-red-500/5"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  onClick={onClose}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-blue hover:bg-blue/5"
                >
                  <LogIn size={16} /> Sign In
                </Link>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </div>,
    document.body
  );
}
