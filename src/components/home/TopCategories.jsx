import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CATEGORIES } from "../../constants";
import { supabase } from "../../services/supabaseClient";
import { useAsyncData } from "../../hooks/useAsyncData";

async function fetchCategoryCounts() {
  const { data, error } = await supabase.from("products").select("category_id");
  if (error) throw error;
  const counts = {};
  (data || []).forEach((row) => {
    counts[row.category_id] = (counts[row.category_id] || 0) + 1;
  });
  return counts;
}

export default function TopCategories() {
  const { data: counts } = useAsyncData(fetchCategoryCounts, []);

  return (
    <section className="container-shell py-14 sm:py-16">
      <SectionHeader eyebrow="Browse" title="Top Categories" description="Jump straight to the gear you're after." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {CATEGORIES.map((cat) => {
          const Icon = Icons[cat.icon] || Icons.Cpu;
          const count = counts?.[cat.id] ?? 0;
          return (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group card-surface flex flex-col items-center gap-3 px-4 py-7 text-center transition-all hover:-translate-y-1 hover:border-blue hover:shadow-lg hover:shadow-blue/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                <Icon size={22} />
              </span>
              <span className="text-sm font-semibold text-ink dark:text-white">{cat.label}</span>
              <span className="text-xs text-slate">{count} products</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
