import type { CalculatorStatus } from "../../types";

const STATUS_CONFIG: Record<CalculatorStatus, { label: string; tone: string; dot: string; description: string }> = {
  good: {
    label: "Satisfatório",
    tone: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-900",
    dot: "bg-emerald-600",
    description: "CR maior ou igual a 60.",
  },
  warning: {
    label: "Atenção",
    tone: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-900",
    dot: "bg-amber-500",
    description: "CR menor que 60, com mais aprovações que reprovações.",
  },
  bad: {
    label: "Insuficiente",
    tone: "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-900",
    dot: "bg-rose-600",
    description: "CR menor que 60 e aprovações menores ou iguais às reprovações.",
  },
};

export function StatusBadge({ status }: { status: CalculatorStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-semibold ${config.tone}`}
      title={config.description}
    >
      <span className={`h-2 w-2 rounded-[2px] ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}
