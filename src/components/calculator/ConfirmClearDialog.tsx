import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  count: number;
};

export function ConfirmClearDialog({ open, onClose, onConfirm, count }: Props) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-950/60 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150"
      />
      <div className="fixed inset-0 z-50 w-screen overflow-y-auto p-4">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className="w-full max-w-md transform overflow-hidden rounded-md border border-slate-200 bg-white p-6 shadow-xl transition-all data-[closed]:translate-y-3 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-400">
                <ExclamationTriangleIcon className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle as="h3" className="text-base font-semibold text-slate-900 dark:text-white">
                  Limpar todas as disciplinas?
                </DialogTitle>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Isso vai remover {count === 1 ? "a disciplina lançada" : `as ${count} disciplinas lançadas`} e zerar o cálculo do CR. Essa ação não pode ser desfeita.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancelar
              </button>
              <button
                onClick={() => { onConfirm(); onClose(); }}
                className="inline-flex h-10 items-center justify-center rounded-md bg-rose-700 px-4 text-sm font-semibold text-white hover:bg-rose-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:bg-rose-600 dark:hover:bg-rose-500 dark:focus-visible:ring-offset-slate-900"
              >
                Limpar tudo
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
