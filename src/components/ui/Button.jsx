import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { classNames } from "../../utils/format";

const VARIANTS = {
  primary:
    "bg-blue text-white hover:bg-blue-dark focus-visible:outline-blue shadow-sm shadow-blue/20",
  secondary:
    "bg-ink text-white hover:bg-slate-800 focus-visible:outline-ink dark:bg-white dark:text-ink dark:hover:bg-slate-200",
  outline:
    "border border-slate-300 dark:border-slate-700 text-ink dark:text-white hover:border-blue hover:text-blue bg-transparent",
  ghost: "text-ink dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800",
  accent: "bg-emerald text-white hover:bg-emerald/90",
  danger: "bg-red-500 text-white hover:bg-red-600",
};

const SIZES = {
  sm: "text-sm px-3 py-1.5 gap-1.5 rounded-lg",
  md: "text-sm px-4 py-2.5 gap-2 rounded-xl",
  lg: "text-base px-6 py-3 gap-2 rounded-xl",
  icon: "p-2.5 rounded-xl",
};

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      as: Component = "button",
      className = "",
      isLoading = false,
      disabled = false,
      icon: Icon,
      iconPosition = "left",
      ...rest
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        disabled={disabled || isLoading}
        className={classNames(
          "inline-flex items-center justify-center font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]",
          VARIANTS[variant],
          SIZES[size],
          className
        )}
        {...rest}
      >
        {isLoading && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
        {!isLoading && Icon && iconPosition === "left" && <Icon size={16} aria-hidden="true" />}
        {children}
        {!isLoading && Icon && iconPosition === "right" && <Icon size={16} aria-hidden="true" />}
      </Component>
    );
  }
);

Button.displayName = "Button";
export default Button;
