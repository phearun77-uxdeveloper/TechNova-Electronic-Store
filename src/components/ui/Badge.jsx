import { classNames } from "../../utils/format";

const VARIANTS = {
  blue: "bg-blue/10 text-blue",
  emerald: "bg-emerald/10 text-emerald",
  orange: "bg-orange/10 text-orange",
  ink: "bg-ink/10 text-ink dark:bg-white/10 dark:text-white",
  cyan: "bg-cyan/10 text-cyan",
  slate: "bg-slate/10 text-slate",
  red: "bg-red-500/10 text-red-500",
};

export default function Badge({ children, variant = "blue", className = "", ...rest }) {
  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        VARIANTS[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
