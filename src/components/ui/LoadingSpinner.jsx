import { Loader2 } from "lucide-react";
import { classNames } from "../../utils/format";

export default function LoadingSpinner({ size = 28, label = "Loading", fullPage = false, className = "" }) {
  const spinner = (
    <div className={classNames("flex flex-col items-center justify-center gap-3 text-blue", className)} role="status">
      <Loader2 size={size} className="animate-spin" aria-hidden="true" />
      <span className="text-sm text-slate">{label}</span>
    </div>
  );

  if (fullPage) {
    return <div className="flex min-h-[50vh] w-full items-center justify-center">{spinner}</div>;
  }
  return spinner;
}
