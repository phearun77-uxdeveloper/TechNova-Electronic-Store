import { Save, ShoppingCart, Trash2, LayoutList } from "lucide-react";
import Button from "../ui/Button";
import { formatPrice } from "../../utils/format";
import { useSetupBuilder } from "../../context/SetupBuilderContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { BUILDER_CATEGORIES } from "../../constants";

export default function SetupSummary() {
  const { selections, totalPrice, selectedCount, clearSetup, saveCurrentSetup, setupName, setSetupName } = useSetupBuilder();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const addAllToCart = () => {
    Object.values(selections)
      .filter(Boolean)
      .forEach((p) => addToCart(p, 1));
    showToast(`${selectedCount} items added to cart`, "success");
  };

  const handleSave = () => {
    if (selectedCount === 0) {
      showToast("Add at least one component before saving", "warning");
      return;
    }
    saveCurrentSetup();
    showToast("Setup saved to your profile", "success");
  };

  return (
    <div className="card-surface sticky top-24 flex flex-col gap-5 p-5">
      <div className="flex items-center gap-2">
        <LayoutList size={18} className="text-blue" />
        <h2 className="text-lg font-semibold text-ink dark:text-white">Setup Summary</h2>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-slate">Setup name</span>
        <input
          value={setupName}
          onChange={(e) => setSetupName(e.target.value)}
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
        />
      </label>

      <ul className="flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
        {BUILDER_CATEGORIES.map((slot) => {
          const item = selections[slot.id];
          return (
            <li key={slot.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
              <span className="text-slate">{slot.label}</span>
              <span className={item ? "font-medium text-ink dark:text-white" : "text-slate italic"}>
                {item ? formatPrice(item.price) : "Not selected"}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-4 text-base font-bold text-ink dark:text-white">
        <span>Total Price</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        <Button icon={ShoppingCart} onClick={addAllToCart} disabled={selectedCount === 0}>
          Add All to Cart
        </Button>
        <Button variant="outline" icon={Save} onClick={handleSave}>
          Save Setup
        </Button>
        <Button variant="ghost" icon={Trash2} onClick={clearSetup} disabled={selectedCount === 0}>
          Clear Setup
        </Button>
      </div>
    </div>
  );
}
