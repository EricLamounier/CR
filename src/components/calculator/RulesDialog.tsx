import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { Cross2Icon, InfoCircledIcon } from "@radix-ui/react-icons";
import type { CalculatorSummary } from "../../types";

type Props = {
  open: boolean;
  onClose: () => void;
  summary: CalculatorSummary;
};

export function RulesDialog({ open, onClose, summary }: Props) {
  const { cr, approved, failed, status } = summary;

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] transition-opacity data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150"
      />
      <div className="fixed inset-0 z-50 w-screen overflow-y-auto p-4">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className="relative w-full max-w-2xl transform overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl transition-all data-[closed]:translate-y-3 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6 sm:py-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                  <InfoCircledIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <DialogTitle as="h3" className="text-lg font-semibold text-slate-900 dark:text-white">
                    Como o CR é calculado
                  </DialogTitle>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Entenda a fórmula e a regra de situação usada pelo simulador.
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Fechar"
              >
                <Cross2Icon className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:px-6 sm:py-6">
              <section>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Fórmula</h4>
                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-slate-950/50">
                  <p className="text-center text-base font-medium text-slate-900 dark:text-slate-100">
                    CR = &Sigma; (Nota &times; Créditos) &divide; &Sigma; (Créditos)
                  </p>
                  <p className="mt-3 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Média ponderada das notas, considerando como peso o número de créditos de cada disciplina.
                  </p>
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                  <li className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>O CR é calculado com <strong className="font-semibold text-slate-900 dark:text-white">uma casa decimal, sem arredondamento</strong> (truncamento).</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>Disciplinas com nota <strong className="font-semibold text-slate-900 dark:text-white">&ge; (maior ou igual a) 60</strong> são consideradas aprovadas; abaixo de 60, reprovadas.</span>
                  </li>
                </ul>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Regra de situação</h4>
                <div className="mt-3 space-y-3">
                  <RuleItem color="bg-blue-500" badge="Azul / Satisfatório" badgeClass="bg-blue-50 text-blue-800 ring-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:ring-blue-800">
                    CR <strong className="font-semibold">&ge; (maior ou igual a) 60</strong>.
                  </RuleItem>
                  <RuleItem color="bg-amber-500" badge="Amarelo / Atenção" badgeClass="bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800">
                    CR <strong className="font-semibold">&lt; (menor que) 60</strong> e número de aprovações <strong className="font-semibold">&gt; (maior que)</strong> número de reprovações.
                  </RuleItem>
                  <RuleItem color="bg-rose-500" badge="Vermelho / Insuficiente" badgeClass="bg-rose-50 text-rose-800 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:ring-rose-800">
                    CR <strong className="font-semibold">&lt; (menor que) 60</strong> e número de aprovações <strong className="font-semibold">&le; (menor ou igual a)</strong> número de reprovações.
                  </RuleItem>
                </div>
              </section>

              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Seu resultado atual</h4>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
                  {status === "good" && (
                    <>Seu CR é <strong className="text-slate-900 dark:text-white">{cr.toFixed(1)}</strong> (&ge; (maior ou igual a) 60). Situação <span className="font-medium text-blue-700 dark:text-blue-400">satisfatória</span>.</>
                  )}
                  {status === "warning" && (
                    <>Seu CR é <strong className="text-slate-900 dark:text-white">{cr.toFixed(1)}</strong> (&lt; (menor que) 60), com <strong className="text-slate-900 dark:text-white">{approved}</strong> aprovação(ões) e <strong className="text-slate-900 dark:text-white">{failed}</strong> reprovação(ões). Como há mais aprovações do que reprovações, a situação fica em <span className="font-medium text-amber-700 dark:text-amber-400">atenção</span>.</>
                  )}
                  {status === "bad" && (
                    <>Seu CR é <strong className="text-slate-900 dark:text-white">{cr.toFixed(1)}</strong> (&lt; (menor que) 60), com <strong className="text-slate-900 dark:text-white">{approved}</strong> aprovação(ões) e <strong className="text-slate-900 dark:text-white">{failed}</strong> reprovação(ões). Como as aprovações não superam as reprovações, a situação fica <span className="font-medium text-rose-700 dark:text-rose-400">insuficiente</span>.</>
                  )}
                </p>
              </section>

              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">
                Fonte:{" "}
                <a
                  className="font-medium text-violet-700 underline underline-offset-2 hover:text-violet-800 dark:text-violet-400 dark:hover:text-violet-300"
                  href="https://www.pre.ufv.br/regime-didatico/?chapters=avaliacoes-do-rendimento#coeficiente-de-rendimento"
                  target="_blank"
                  rel="noreferrer"
                >
                  Regime Didático UFV — Coeficiente de Rendimento
                </a>
              </p>
            </div>

            <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/40 sm:px-6">
              <button
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700"
              >
                Entendi
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

function RuleItem({ color, badge, badgeClass, children }: { color: string; badge: string; badgeClass: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900/40">
      <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${color}`} aria-hidden="true" />
      <div className="min-w-0">
        <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${badgeClass}`}>{badge}</span>
        <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-400">{children}</p>
      </div>
    </div>
  );
}
