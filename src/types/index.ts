export type DisciplineRow = {
  id: string;
  name: string;
  credits: number;
  grade: number;
};

export type CalculatorStatus = "good" | "warning" | "bad";

export type CalculatorSummary = {
  cr: number;
  crDisplay: string;
  approved: number;
  failed: number;
  totalCredits: number;
  status: CalculatorStatus;
};
