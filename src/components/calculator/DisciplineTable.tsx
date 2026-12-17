import { useState } from "react";
import { CheckIcon, Cross2Icon, Pencil1Icon, PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import type { DisciplineRow } from "../../types";
import { isValidRow } from "../../lib/cr";

type Props = {
  rows: DisciplineRow[];
  onUpdate: (id: string, patch: Partial<Omit<DisciplineRow, "id">>) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
};

export function DisciplineTable({ rows, onUpdate, onRemove, onAdd }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({ name: "", credits: "", grade: "" });
  const [errors, setErrors] = useState<{ name?: string; credits?: string; grade?: string }>({});

  const startEdit = (row: DisciplineRow) => {
    setEditingId(row.id);
    setDraft({ name: row.name, credits: String(row.credits), grade: String(row.grade) });
    setErrors({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setErrors({});
  };

  const saveEdit = (id: string) => {
    const result = isValidRow(draft);
    setErrors(result.errors);
    if (!result.valid) return;
    onUpdate(id, { name: draft.name.trim(), credits: Number(draft.credits), grade: Number(draft.grade) });
    setEditingId(null);
  };

  if (rows.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
        <p className="text-sm font-medium text-slate-900 dark:text-white">Nenhuma disciplina ainda</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Adicione suas matérias para ver o CR.</p>
        <button
          onClick={onAdd}
          className="mt-4 inline-flex h-10 items-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          <PlusIcon className="h-4 w-4" />
          Nova disciplina
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Desktop table */}
      <div className="hidden md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-950 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3 font-semibold">Disciplina</th>
              <th className="px-4 py-3 font-semibold w-28">Créditos</th>
              <th className="px-4 py-3 font-semibold w-28">Nota</th>
              <th className="px-4 py-3 font-semibold w-28">Situação</th>
              <th className="px-4 py-3 font-semibold w-24 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.map((row) => {
              const isEditing = editingId === row.id;
              const approved = row.grade >= 60;
              return (
                <tr key={row.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-2.5 align-middle">
                    {isEditing ? (
                      <InlineField error={errors.name}>
                        <input
                          value={draft.name}
                          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                          className={inlineInputClass(!!errors.name)}
                          aria-label="Nome da disciplina"
                          autoFocus
                        />
                      </InlineField>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEdit(row)}
                        className="w-full truncate text-left font-medium text-slate-800 hover:text-slate-950 dark:text-slate-100 dark:hover:text-white"
                        title="Clique para editar"
                      >
                        {row.name || <span className="text-slate-400 italic">Sem nome</span>}
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-2.5 align-middle">
                    {isEditing ? (
                      <InlineField error={errors.credits}>
                        <input
                          type="number" min={1} step={1}
                          value={draft.credits}
                          onChange={(e) => setDraft({ ...draft, credits: e.target.value })}
                          className={inlineInputClass(!!errors.credits)}
                          aria-label="Créditos"
                        />
                      </InlineField>
                    ) : (
                      <button type="button" onClick={() => startEdit(row)} className="tabular-nums text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                        {row.credits}
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-2.5 align-middle">
                    {isEditing ? (
                      <InlineField error={errors.grade}>
                        <input
                          type="number" min={0} max={100} step="0.1"
                          value={draft.grade}
                          onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
                          className={inlineInputClass(!!errors.grade)}
                          aria-label="Nota"
                        />
                      </InlineField>
                    ) : (
                      <button type="button" onClick={() => startEdit(row)} className="tabular-nums text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
                        {Number(row.grade).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 1 })}
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-2.5 align-middle">
                    <span className={`inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium ${approved ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300" : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"}`}>
                      {approved ? "Aprovado" : "Reprovado"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 align-middle">
                    <div className="flex items-center justify-end gap-1">
                      {isEditing ? (
                        <>
                          <IconButton label="Salvar" onClick={() => saveEdit(row.id)} tone="primary"><CheckIcon /></IconButton>
                          <IconButton label="Cancelar" onClick={cancelEdit}><Cross2Icon /></IconButton>
                        </>
                      ) : (
                        <>
                          <IconButton label="Editar" onClick={() => startEdit(row)}><Pencil1Icon /></IconButton>
                          <IconButton label="Remover" onClick={() => onRemove(row.id)} tone="danger"><TrashIcon /></IconButton>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile list (inline editing) */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
        {rows.map((row) => {
          const isEditing = editingId === row.id;
          const approved = row.grade >= 60;
          return (
            <div key={row.id} className="p-4">
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Disciplina</label>
                    <input
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      className={inlineInputClass(!!errors.name)}
                      autoFocus
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Créditos</label>
                      <input type="number" min={1} value={draft.credits} onChange={(e) => setDraft({ ...draft, credits: e.target.value })} className={inlineInputClass(!!errors.credits)} />
                      {errors.credits && <p className="mt-1 text-xs text-rose-600">{errors.credits}</p>}
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Nota</label>
                      <input type="number" min={0} max={100} step="0.1" value={draft.grade} onChange={(e) => setDraft({ ...draft, grade: e.target.value })} className={inlineInputClass(!!errors.grade)} />
                      {errors.grade && <p className="mt-1 text-xs text-rose-600">{errors.grade}</p>}
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button onClick={cancelEdit} className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Cancelar</button>
                    <button onClick={() => saveEdit(row.id)} className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white">Salvar</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <button type="button" onClick={() => startEdit(row)} className="min-w-0 flex-1 text-left">
                    <p className="truncate font-medium text-slate-900 dark:text-slate-100">{row.name || <span className="text-slate-400 italic">Sem nome</span>}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums">{row.credits}</span> créd. · nota <span className="tabular-nums font-medium text-slate-700 dark:text-slate-300">{Number(row.grade).toLocaleString("pt-BR")}</span>
                      <span className="ml-2 text-slate-500 dark:text-slate-400">(editar)</span>
                    </p>
                  </button>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className={`inline-flex items-center rounded-sm border px-2 py-1 text-[11px] font-medium ${approved ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300" : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"}`}>
                      {approved ? "Aprov." : "Reprov."}
                    </span>
                    <button
                      onClick={() => onRemove(row.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/30 dark:hover:text-rose-400"
                      aria-label="Remover"
                      title="Remover"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InlineField({ error, children }: { error?: string; children: React.ReactNode }) {
  return (
    <div>
      {children}
      {error && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}

function IconButton({ label, onClick, tone = "default", children }: { label: string; onClick: () => void; tone?: "default" | "primary" | "danger"; children: React.ReactNode }) {
  const tones = {
    default: "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white",
    primary: "text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30",
    danger: "text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/30",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

function inlineInputClass(hasError: boolean) {
  return [
    "block h-9 w-full rounded-md border bg-white px-3 text-sm text-slate-900 shadow-sm",
    "focus:outline-none focus:ring-2 focus:ring-offset-0 dark:bg-slate-950 dark:text-slate-100",
    hasError
      ? "border-rose-300 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-800 dark:focus:ring-rose-900/40"
      : "border-slate-300 focus:border-slate-500 focus:ring-slate-200 dark:border-slate-700 dark:focus:ring-slate-800",
  ].join(" ");
}
