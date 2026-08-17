import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

const ToastContext = createContext(null);
let toastId = 0;

const ICONS = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
};

const STYLES = {
  success: "border-emerald/30 bg-emerald/10 text-emerald",
  info: "border-blue/30 bg-blue/10 text-blue",
  warning: "border-orange/30 bg-orange/10 text-orange",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success") => {
      const id = ++toastId;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismiss(id), 3200);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 sm:bottom-6 sm:right-6"
        role="status"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const Icon = ICONS[t.type] || CheckCircle2;
          return (
            <div
              key={t.id}
              className={`animate-fade-up flex items-center gap-3 rounded-xl border ${STYLES[t.type]} bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3 shadow-lg shadow-ink/10 min-w-[240px] max-w-[340px]`}
            >
              <Icon size={18} className="shrink-0" aria-hidden="true" />
              <p className="text-sm font-medium text-ink dark:text-slate-100 flex-1">{t.message}</p>
              <button
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="text-slate hover:text-ink dark:hover:text-white shrink-0"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
