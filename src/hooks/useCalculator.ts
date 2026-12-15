import { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { calculateSummary } from "../lib/cr";
import { clearRows, loadRows, saveRows } from "../lib/storage";
import type { DisciplineRow } from "../types";

export function useCalculator() {
  const [rows, setRows] = useState<DisciplineRow[]>(() => loadRows());

  useEffect(() => {
    saveRows(rows);
  }, [rows]);

  const summary = useMemo(() => calculateSummary(rows), [rows]);

  const addRow = (input: Omit<DisciplineRow, "id">) => {
    setRows((prev) => [...prev, { ...input, id: uuidv4() }]);
  };

  const updateRow = (id: string, patch: Partial<Omit<DisciplineRow, "id">>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const clearAll = () => {
    clearRows();
    setRows([]);
  };

  return { rows, summary, addRow, updateRow, removeRow, clearAll };
}
