import type { CalculatorStatus } from "../../types";

const STATUS_CONFIG: Record<CalculatorStatus, { label: string; tone: string; dot: string; description: string }> = {
  good: {
    label: "Satisfatório",
    tone: "bg-blue-50 text-blue-800 ring-blue-200 dark:bg-blue-950/40 dark:text-blue-200 dark:ring-blue-800",
    dot: "bg-blue-500",
    description: "CR maior ou igual a 60.",
  },
  warning: {
    label: "Atenção",
    tone: "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800",
    dot: "bg-amber-500",
    description: "CR menor que 60, com mais aprovações que reprovações.",
  },
  bad: {
    label: "Insuficiente",
    tone: "bg-rose-50 text-rose-800 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-800",
    dot: "bg-rose-500",
    description: "CR menor que 60 e aprovações menores ou iguais às reprovações.",
  },
};

export function StatusBadge({ status }: { status: CalculatorStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${config.tone}`}
      title={config.description}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}
