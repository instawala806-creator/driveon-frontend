"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastContext = createContext(null);

const VARIANTS = {
  success: {
    icon: CheckCircle2,
    iconClass: "text-success",
    ring: "bg-success-soft",
  },
  error: { icon: AlertCircle, iconClass: "text-danger", ring: "bg-danger-soft" },
  warning: {
    icon: TriangleAlert,
    iconClass: "text-warning",
    ring: "bg-warning-soft",
  },
  info: { icon: Info, iconClass: "text-ink", ring: "bg-accent-soft" },
};

let counter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const toast = useCallback(
    (input) => {
      counter += 1;
      const id = `toast-${counter}`;
      const next = {
        id,
        title: typeof input === "string" ? input : input.title,
        description: typeof input === "string" ? undefined : input.description,
        variant: (typeof input === "object" && input.variant) || "success",
        duration: (typeof input === "object" && input.duration) || 4200,
      };
      setToasts((prev) => [...prev.slice(-3), next]);
      const timer = setTimeout(() => dismiss(id), next.duration);
      timers.current.set(id, timer);
      return id;
    },
    [dismiss]
  );

  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((t) => clearTimeout(t));
      map.clear();
    };
  }, []);

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[120] flex flex-col items-center gap-2 px-4 pb-5 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end sm:px-0 sm:pb-0"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const variant = VARIANTS[t.variant] || VARIANTS.info;
            const Icon = variant.icon;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-field border border-line bg-surface shadow-lift"
              >
                <div className="flex items-start gap-3 p-3.5">
                  <span
                    className={cn(
                      "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full",
                      variant.ring
                    )}
                  >
                    <Icon className={cn("size-4", variant.iconClass)} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink">{t.title}</p>
                    {t.description ? (
                      <p className="mt-0.5 text-[13px] leading-snug text-muted">
                        {t.description}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => dismiss(t.id)}
                    aria-label="Dismiss notification"
                    className="-m-1 rounded-full p-1 text-muted transition hover:bg-cream hover:text-ink"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    // Keeps isolated previews and tests from crashing.
    return { toast: () => {}, dismiss: () => {} };
  }
  return ctx;
}
