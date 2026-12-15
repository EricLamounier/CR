import type { DisciplineRow } from "../types";

const STORAGE_KEY = "cr-simulator.rows.v1";
const LEGACY_PREFIX = "CR-";

export function loadRows(): DisciplineRow[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return sanitizeRows(parsed);
    }

    // Migrate legacy rows saved as CR-<key>
    const legacy: unknown[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LEGACY_PREFIX)) {
        const value = localStorage.getItem(key);
        if (value) {
          try {
            legacy.push(JSON.parse(value));
          } catch {
            // ignore broken entry
          }
        }
      }
    }

    if (legacy.length > 0) {
      const migrated = sanitizeRows(legacy);
      saveRows(migrated);
      // clean legacy keys
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(LEGACY_PREFIX)) keysToRemove.push(key);
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
      return migrated;
    }

    return [];
  } catch {
    return [];
  }
}

export function saveRows(rows: DisciplineRow[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
}

export function clearRows(): void {
  localStorage.removeItem(STORAGE_KEY);
  // also clear legacy leftovers
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(LEGACY_PREFIX)) keysToRemove.push(key);
  }
  keysToRemove.forEach((k) => localStorage.removeItem(k));
}

function sanitizeRows(items: unknown[]): DisciplineRow[] {
  const rows: DisciplineRow[] = [];
  for (const item of items) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const id = typeof obj.id === "string" ? obj.id : typeof obj.key === "string" ? obj.key : null;
    const name = typeof obj.name === "string" ? obj.name : typeof obj.disciplina === "string" ? obj.disciplina : "";
    const credits = Number(obj.credits ?? obj.creditos);
    const grade = Number(obj.grade ?? obj.nf);
    if (!id || !Number.isFinite(credits) || !Number.isFinite(grade)) continue;
    rows.push({ id, name, credits, grade });
  }
  return rows;
}
