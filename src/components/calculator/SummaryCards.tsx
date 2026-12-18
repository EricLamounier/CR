import type { CalculatorSummary } from "../../types";
import { StatusBadge } from "./StatusBadge";

export function SummaryCards({ summary }: { summary: CalculatorSummary }) {
  const statusStyles: Record<CalculatorSummary["status"], { border: string; value: string; label: string }> = {
    good: {
      border: "border-l-4 border-l-emerald-600 border-y border-r border-slate-200 dark:border-y-slate-800 dark:border-r-slate-800",
      value: "text-emerald-700 dark:text-emerald-400",
      label: "text-emerald-700 dark:text-emerald-400",
    },
    warning: {
      border: "border-l-4 border-l-amber-500 border-y border-r border-slate-200 dark:border-y-slate-800 dark:border-r-slate-800",
      value: "text-amber-700 dark:text-amber-400",
      label: "text-amber-700 dark:text-amber-400",
    },
    bad: {
      border: "border-l-4 border-l-rose-600 border-y border-r border-slate-200 dark:border-y-slate-800 dark:border-r-slate-800",
      value: "text-rose-700 dark:text-rose-400",
      label: "text-rose-700 dark:text-rose-400",
    },
  };

  const s = statusStyles[summary.status];

  return (
    <section
      className={`sticky top-3 z-30 overflow-hidden rounded-md bg-white p-5 shadow-[0_8px_22px_-6px_rgba(0,0,0,4)] dark:bg-slate-900 ${s.border}`}
      aria-label="Resultado do coeficiente de rendimento"
    >
      <div className="relative flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">Coeficiente de Rendimento</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-4xl font-semibold tracking-tight tabular-nums ${s.value}`}>
              {summary.crDisplay}
            </span>
            <span className="text-sm text-slate-400 dark:text-slate-500">/ 100</span>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <StatusBadge status={summary.status} />
        </div>
      </div>
    </section>
  );
}
