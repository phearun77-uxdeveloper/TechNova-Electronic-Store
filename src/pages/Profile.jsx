import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, LayoutList, Trash2, Package, Mail, ShieldCheck } from "lucide-react";
import Badge from "../components/ui/Badge";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useSetupBuilder } from "../context/SetupBuilderContext";
import { useAuth } from "../context/AuthContext";
import { fetchMyOrders } from "../services/ordersApi";
import { formatPrice } from "../utils/format";

const STATUS_VARIANT = {
  pending: "orange",
  paid: "blue",
  shipped: "cyan",
  delivered: "emerald",
  cancelled: "slate",
};

export default function Profile() {
  const { items: cartItems, total } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { savedSetups, deleteSavedSetup } = useSetupBuilder();
  const { user, profile, isAdmin } = useAuth();

  const [orders, setOrders] = useState(null);

  useEffect(() => {
    if (!user) return;
    fetchMyOrders(user.id).then(setOrders);
  }, [user]);

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "Shopper";

  return (
    <div className="container-shell py-8 sm:py-10">
      <div className="mb-8 flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br from-blue to-cyan p-8 text-center text-white sm:flex-row sm:text-left">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white/15 text-3xl font-bold">
          {displayName.charAt(0).toUpperCase()}
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{displayName}</h1>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-white/85 sm:justify-start">
            <span className="flex items-center gap-1.5">
              <Mail size={14} /> {profile?.email || user?.email}
            </span>
          </div>
          {profile?.created_at && (
            <p className="mt-1 text-xs text-white/70">
              Member since {new Date(profile.created_at).toLocaleDateString(undefined, { month: "long", year: "numeric" })}
            </p>
          )}
        </div>
        {isAdmin && (
          <Badge variant="ink" className="!bg-white/15 !text-white shrink-0">
            <ShieldCheck size={12} /> Admin
          </Badge>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-3 mb-10">
        <div className="card-surface flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue/10 text-blue">
            <ShoppingCart size={20} />
          </span>
          <div>
            <p className="text-xs text-slate">Cart Summary</p>
            <p className="text-lg font-bold text-ink dark:text-white">{cartItems.length} items · {formatPrice(total)}</p>
          </div>
        </div>
        <div className="card-surface flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange">
            <Heart size={20} />
          </span>
          <div>
            <p className="text-xs text-slate">Wishlist Summary</p>
            <p className="text-lg font-bold text-ink dark:text-white">{wishlistItems.length} items saved</p>
          </div>
        </div>
        <div className="card-surface flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
            <LayoutList size={20} />
          </span>
          <div>
            <p className="text-xs text-slate">Saved Setups</p>
            <p className="text-lg font-bold text-ink dark:text-white">{savedSetups.length} configurations</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink dark:text-white">
            <LayoutList size={18} className="text-blue" /> Saved Setups
          </h2>
          {savedSetups.length === 0 ? (
            <EmptyState
              icon={LayoutList}
              title="No saved setups"
              description="Build a custom setup and save it to see it here."
              actionLabel="Build Your Setup"
              actionTo="/build-your-setup"
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {savedSetups.map((setup) => (
                <li key={setup.id} className="card-surface flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-sm font-semibold text-ink dark:text-white">{setup.name}</p>
                    <p className="text-xs text-slate">
                      {Object.keys(setup.selections).length} components · {formatPrice(setup.totalPrice)}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteSavedSetup(setup.id)}
                    aria-label={`Delete ${setup.name}`}
                    className="p-2 text-slate hover:text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink dark:text-white">
            <Package size={18} className="text-blue" /> Order History
          </h2>
          {orders === null ? (
            <LoadingSpinner label="Loading orders..." />
          ) : orders.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No orders yet"
              description="Your placed orders will show up here."
              actionLabel="Start Shopping"
              actionTo="/shop"
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {orders.map((order) => (
                <li key={order.id} className="card-surface p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink dark:text-white">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-xs text-slate">
                        {new Date(order.created_at).toLocaleDateString()} · {(order.order_items || []).length} items
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={STATUS_VARIANT[order.status] || "slate"}>{order.status}</Badge>
                      <span className="text-sm font-bold text-ink dark:text-white">{formatPrice(order.total)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {cartItems.length > 0 && (
            <div className="mt-6 card-surface p-5">
              <h3 className="mb-3 text-sm font-semibold text-ink dark:text-white">Ready to check out?</h3>
              <p className="mb-4 text-xs text-slate">
                {cartItems.length} item{cartItems.length > 1 ? "s" : ""} in your cart totaling {formatPrice(total)}.
              </p>
              <Link
                to="/cart"
                className="inline-flex items-center rounded-xl bg-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-dark"
              >
                Go to Cart
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
