import { useState, useCallback, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Heart, Menu, Sun, Moon, Cpu, User, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { NAV_LINKS } from "../../constants";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, isAdmin, signOut } = useAuth();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const accountRef = useRef(null);

  const onSearchSubmit = useCallback(
    (e) => {
      e.preventDefault();
      navigate(`/shop${query ? `?search=${encodeURIComponent(query)}` : ""}`);
    },
    [navigate, query]
  );

  useEffect(() => {
    const onClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleSignOut = async () => {
    setAccountOpen(false);
    await signOut();
    showToast("Signed out", "info");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-ink/85 backdrop-blur-lg">
      <div className="container-shell flex h-16 items-center gap-4">
        <button
          className="lg:hidden p-2 -ml-2 text-ink dark:text-white"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={22} />
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="TechNova home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue to-cyan text-white">
            <Cpu size={18} />
          </span>
          <span className="hidden sm:block font-display text-lg font-bold tracking-tight">
            Tech<span className="text-blue">Nova</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 ml-4 overflow-x-auto scrollbar-none" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="whitespace-nowrap px-2.5 py-2 rounded-lg text-[13px] font-medium text-slate hover:text-blue hover:bg-blue/5 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={onSearchSubmit} className="hidden xl:flex flex-1 max-w-xs ml-auto" role="search">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search laptops, phones, gear..."
              aria-label="Search products"
              className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 py-2 pl-9 pr-4 text-sm focus-visible:outline-blue"
            />
          </div>
        </form>

        <div className="flex items-center gap-1 ml-auto">
          <button
            onClick={onSearchSubmit}
            className="xl:hidden p-2 text-ink dark:text-white"
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 text-ink dark:text-white hover:text-blue rounded-lg"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link
            to="/wishlist"
            className="relative p-2 text-ink dark:text-white hover:text-blue rounded-lg"
            aria-label={`Wishlist, ${wishlistItems.length} items`}
          >
            <Heart size={20} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange px-1 text-[10px] font-bold text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            className="relative p-2 text-ink dark:text-white hover:text-blue rounded-lg"
            aria-label={`Cart, ${totalItems} items`}
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
          <div className="relative hidden sm:block" ref={accountRef}>
            {user ? (
              <>
                <button
                  onClick={() => setAccountOpen((o) => !o)}
                  className="flex items-center gap-1 p-2 text-ink dark:text-white hover:text-blue rounded-lg"
                  aria-label="Account menu"
                  aria-expanded={accountOpen}
                >
                  <User size={20} />
                  <ChevronDown size={13} />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 shadow-lg shadow-ink/10 animate-fade-in">
                    <p className="truncate px-3 py-2 text-xs text-slate">{profile?.email || user.email}</p>
                    <Link
                      to="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-blue/5 hover:text-blue"
                    >
                      <User size={14} /> Profile
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-blue/5 hover:text-blue"
                      >
                        <LayoutDashboard size={14} /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-500 hover:bg-red-500/5"
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1 p-2 text-ink dark:text-white hover:text-blue rounded-lg"
                aria-label="Sign in"
              >
                <User size={20} />
              </Link>
            )}
          </div>
        </div>
      </div>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
