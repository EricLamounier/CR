import { useState } from "react";
import { EraserIcon, InfoCircledIcon, PlusIcon } from "@radix-ui/react-icons";
import { useCalculator } from "./hooks/useCalculator";
import { DisciplineTable } from "./components/calculator/DisciplineTable";
import { SummaryCards } from "./components/calculator/SummaryCards";
import { RulesDialog } from "./components/calculator/RulesDialog";
import { ConfirmClearDialog } from "./components/calculator/ConfirmClearDialog";
import { AddDisciplineDialog } from "./components/calculator/AddDisciplineDialog";
import logoUFVBlack from "./assets/ufvcrpblack.png";
import logoUFVWhite from "./assets/ufvcrpwhite.png";

export default function App() {
  const { rows, summary, addRow, updateRow, removeRow, clearAll } = useCalculator();
  const [rulesOpen, setRulesOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="min-h-full bg-slate-100 dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={logoUFVBlack}
              alt="Logo UFV"
              className="h-10 w-auto shrink-0 dark:hidden sm:h-11"
            />
            <img
              src={logoUFVWhite}
              alt="Logo UFV"
              className="hidden h-10 w-auto shrink-0 dark:block sm:h-11"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">UFV</p>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Simulador de CR
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setRulesOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Como funciona"
              title="Como funciona"
            >
              <InfoCircledIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => setClearOpen(true)}
              disabled={rows.length === 0}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-rose-200 bg-white text-rose-700 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-900/60 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-rose-950/30"
              aria-label="Limpar tudo"
              title="Limpar tudo"
            >
              <EraserIcon className="h-4 w-4" />
            </button>
          </div>
        </header>

        <SummaryCards summary={summary} />

        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {rows.length === 0
              ? "Nenhuma disciplina lançada"
              : `${rows.length} ${rows.length === 1 ? "disciplina" : "disciplinas"}`}
          </p>
          <button
            onClick={() => setAddOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white dark:focus-visible:ring-offset-slate-950"
          >
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            Nova disciplina
          </button>
        </div>

        <DisciplineTable rows={rows} onUpdate={updateRow} onRemove={removeRow} onAdd={() => setAddOpen(true)} />

        <footer className="border-t border-slate-200 pt-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Cálculo sem arredondamento (1 casa decimal).{" "}
          <a
            className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            href="https://www.pre.ufv.br/regime-didatico/?chapters=avaliacoes-do-rendimento#coeficiente-de-rendimento"
            target="_blank"
            rel="noreferrer"
          >
            Regime Didático UFV
          </a>
        </footer>
      </div>

      <AddDisciplineDialog open={addOpen} onClose={() => setAddOpen(false)} onAdd={addRow} />
      <RulesDialog open={rulesOpen} onClose={() => setRulesOpen(false)} summary={summary} />
      <ConfirmClearDialog
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        onConfirm={clearAll}
        count={rows.length}
      />
    </div>
  );
}
