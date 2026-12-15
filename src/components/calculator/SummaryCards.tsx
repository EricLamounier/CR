import type { CalculatorSummary } from "../../types";
import { StatusBadge } from "./StatusBadge";

export function SummaryCards({ summary }: { summary: CalculatorSummary }) {
  const statusStyles: Record<CalculatorSummary["status"], { border: string; glow: string; value: string }> = {
    good: {
      border: "border-blue-200/80 dark:border-blue-800/60",
      glow: "from-blue-500/10",
      value: "text-blue-700 dark:text-blue-300",
    },
    warning: {
      border: "border-amber-200/80 dark:border-amber-800/60",
      glow: "from-amber-500/10",
      value: "text-amber-700 dark:text-amber-300",
    },
    bad: {
      border: "border-rose-200/80 dark:border-rose-800/60",
      glow: "from-rose-500/10",
      value: "text-rose-700 dark:text-rose-300",
    },
  };

  const s = statusStyles[summary.status];

  return (
    <section
      className={`sticky top-3 z-30 overflow-hidden rounded-2xl border bg-white/90 p-4 shadow-sm backdrop-blur-md dark:bg-slate-900/85 ${s.border}`}
      aria-label="Resultado do coeficiente de rendimento"
    >
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${s.glow} to-transparent`} aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">CR</p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className={`text-3xl font-semibold tracking-tight tabular-nums ${s.value}`}>
              {summary.crDisplay}
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">/ 100</span>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <StatusBadge status={summary.status} />
        </div>
      </div>
    </section>
  );
}
