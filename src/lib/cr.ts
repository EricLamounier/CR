import type { CalculatorStatus, CalculatorSummary, DisciplineRow } from "../types";

/**
 * Truncates a number to 1 decimal place without rounding.
 * Example: 59.99 -> 59.9
 */
export function truncateToOneDecimal(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const factor = 10;
  const sign = value < 0 ? -1 : 1;
  const abs = Math.abs(value);
  // Small epsilon avoids floating point artifacts like 1.2*3
  return (Math.trunc((abs + Number.EPSILON) * factor) / factor) * sign;
}

export function formatCR(value: number): string {
  return truncateToOneDecimal(value).toFixed(1);
}

export function getStatus(cr: number, approved: number, failed: number): CalculatorStatus {
  // CR >= 60 -> azul (satisfatório)
  if (cr >= 60) return "good";
  // CR < 60 e APR <= REP -> vermelho (insuficiente)
  if (approved <= failed) return "bad";
  // CR < 60 e APR > REP -> amarelo (atenção)
  return "warning";
}

export function calculateSummary(rows: DisciplineRow[]): CalculatorSummary {
  let totalCredits = 0;
  let weightedSum = 0;
  let approved = 0;
  let failed = 0;

  for (const row of rows) {
    const credits = Number(row.credits);
    const grade = Number(row.grade);
    if (!Number.isFinite(credits) || credits <= 0 || !Number.isFinite(grade)) continue;

    totalCredits += credits;
    weightedSum += grade * credits;

    if (grade >= 60) approved += 1;
    else failed += 1;
  }

  const rawCr = totalCredits > 0 ? weightedSum / totalCredits : 0;
  const cr = truncateToOneDecimal(rawCr);

  return {
    cr,
    crDisplay: formatCR(rawCr),
    approved,
    failed,
    totalCredits,
    status: getStatus(cr, approved, failed),
  };
}

export function isValidRow(input: {
  name: string;
  credits: number | string;
  grade: number | string;
}): { valid: boolean; errors: { name?: string; credits?: string; grade?: string } } {
  const errors: { name?: string; credits?: string; grade?: string } = {};
  const name = input.name.trim();
  const credits = Number(input.credits);
  const grade = Number(input.grade);

  if (!name) errors.name = "Informe o nome da disciplina.";
  if (input.credits === "" || !Number.isFinite(credits)) errors.credits = "Informe os créditos.";
  else if (!Number.isInteger(credits) || credits <= 0) errors.credits = "Use um inteiro maior que 0.";
  else if (credits > 20) errors.credits = "Valor muito alto (máx. 20).";

  if (input.grade === "" || !Number.isFinite(grade)) errors.grade = "Informe a nota.";
  else if (grade < 0 || grade > 100) errors.grade = "A nota deve estar entre 0 e 100.";

  return { valid: Object.keys(errors).length === 0, errors };
}
