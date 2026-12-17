import { useEffect, useRef, useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { Cross2Icon, PlusIcon } from "@radix-ui/react-icons";
import { isValidRow } from "../../lib/cr";

export type DisciplineFormValues = {
  name: string;
  credits: string;
  grade: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onAdd: (values: { name: string; credits: number; grade: number }) => void;
};

const EMPTY: DisciplineFormValues = { name: "", credits: "", grade: "" };

export function AddDisciplineDialog({ open, onClose, onAdd }: Props) {
  const [values, setValues] = useState<DisciplineFormValues>(EMPTY);
  const [errors, setErrors] = useState<{ name?: string; credits?: string; grade?: string }>({});
  const [touched, setTouched] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      // reset when opening for a clean slate
      setValues(EMPTY);
      setErrors({});
      setTouched(false);
      // focus after transition paint
      setTimeout(() => nameRef.current?.focus(), 50);
    }
  }, [open]);

  const handleChange = (field: keyof DisciplineFormValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched) setErrors(isValidRow(next).errors);
  };

  const submit = (closeAfter: boolean) => {
    const result = isValidRow(values);
    setTouched(true);
    setErrors(result.errors);
    if (!result.valid) return;

    onAdd({
      name: values.name.trim(),
      credits: Number(values.credits),
      grade: Number(values.grade),
    });
    setValues(EMPTY);
    setErrors({});
    setTouched(false);
    if (closeAfter) {
      onClose();
    } else {
      // keep modal open for quick multiple entries
      setTimeout(() => nameRef.current?.focus(), 0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit(false);
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-950/60 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150"
      />
      <div className="fixed inset-0 z-50 w-screen overflow-y-auto p-4">
        <div className="flex min-h-full items-end justify-center sm:items-center">
          <DialogPanel
            transition
            className="w-full max-w-lg transform overflow-hidden rounded-md border border-slate-200 bg-white shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <DialogTitle as="h3" className="text-base font-semibold text-slate-900 dark:text-white">
                  Nova disciplina
                </DialogTitle>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Informe os dados para incluir no cálculo do CR.
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Fechar"
              >
                <Cross2Icon className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-5 py-5">
              <div className="space-y-4">
                <Field label="Disciplina" htmlFor="nome-disciplina" error={errors.name} required>
                  <input
                    ref={nameRef}
                    id="nome-disciplina"
                    name="name"
                    type="text"
                    autoComplete="off"
                    placeholder="Ex.: Cálculo I"
                    value={values.name}
                    onChange={handleChange("name")}
                    className={inputClass(!!errors.name)}
                    maxLength={80}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Créditos" htmlFor="creditos-disciplina" error={errors.credits} required>
                    <input
                      id="creditos-disciplina"
                      name="credits"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={20}
                      step={1}
                      placeholder="4"
                      value={values.credits}
                      onChange={handleChange("credits")}
                      className={inputClass(!!errors.credits)}
                    />
                  </Field>

                  <Field label="Nota final" htmlFor="nota-disciplina" error={errors.grade} required>
                    <input
                      id="nota-disciplina"
                      name="grade"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={100}
                      step="0.1"
                      placeholder="75"
                      value={values.grade}
                      onChange={handleChange("grade")}
                      className={inputClass(!!errors.grade)}
                    />
                  </Field>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Dica: pressione <kbd className="rounded-sm border border-slate-300 bg-slate-100 px-1 py-0.5 font-sans text-[11px] dark:border-slate-700 dark:bg-slate-800">Enter</kbd> para adicionar e continuar lançando.
              </p>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => submit(true)}
                  className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Adicionar e fechar
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white dark:focus-visible:ring-offset-slate-900"
                >
                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                  Adicionar
                </button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      <p className={`mt-1.5 min-h-[1.25rem] text-xs ${error ? "text-rose-600 dark:text-rose-400" : "text-transparent"}`}>
        {error || "placeholder"}
      </p>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return [
    "block h-10 w-full rounded-md border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm",
    "focus:outline-none focus:ring-2 focus:ring-offset-0",
    "dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500",
    hasError
      ? "border-rose-300 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-800 dark:focus:ring-rose-900/40"
      : "border-slate-300 hover:border-slate-400 focus:border-slate-500 focus:ring-slate-200 dark:border-slate-700 dark:hover:border-slate-600 dark:focus:ring-slate-800",
  ].join(" ");
}
