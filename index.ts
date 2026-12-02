export type Category =
  | "cold_rationality"
  | "impulsivity"
  | "lack_of_empathy"
  | "strategic_thinking"
  | "narcissism"
  | "moral_detachment";

export interface Choice {
  text: string;
  score: number;
  irtWeight: number;
}

export interface Question {
  id: number;
  text: string;
  category: Category;
  choices: Choice[];
  difficulty: number;
  discrimination: number;
}

export interface Answer {
  questionId: number;
  choiceIndex: number;
  score: number;
  latencyMs: number;
  category: Category;
}

export interface CategoryResult {
  category: Category;
  label: string;
  score: number;
  theta: number;
  probability: number;
  alpha: number;
  beta: number;
}

export interface DiagnosisResult {
  overall: number;
  categories: CategoryResult[];
  dominantTrait: string;
  advice: string;
}

export type Screen = "start" | "question" | "result";