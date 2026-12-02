import { Answer, Category, CategoryResult, DiagnosisResult } from "../types";
import { questions } from "../data/questions";

const CATEGORY_LABELS: Record<Category, string> = {
  cold_rationality: "冷徹な合理性",
  impulsivity: "衝動性",
  lack_of_empathy: "共感の欠如",
  strategic_thinking: "戦略的思考",
  narcissism: "自己愛性",
  moral_detachment: "道徳的無関心",
};

function logistic(a: number, b: number, theta: number): number {
  return 1 / (1 + Math.exp(-a * (theta - b)));
}

function normalizeLatency(latencyMs: number): number {
  const min = 800;
  const max = 15000;
  if (latencyMs <= min) return 0;
  if (latencyMs >= max) return 1;
  return (latencyMs - min) / (max - min);
}

function updateBetaPrior(
  alpha: number,
  betaParam: number,
  score: number,
  irtWeight: number,
  latencyWeight: number
): { alpha: number; beta: number } {
  const adjustedScore = score * irtWeight * (1 - latencyWeight * 0.3);
  const addAlpha = adjustedScore * 2;
  const addBeta = (1 - adjustedScore) * 2;
  return {
    alpha: alpha + addAlpha,
    beta: betaParam + addBeta,
  };
}

function calculateCategoryResults(answers: Answer[]): CategoryResult[] {
  const categoryMap: Record<
    Category,
    { answers: Answer[]; alpha: number; beta: number }
  > = {
    cold_rationality: { answers: [], alpha: 2, beta: 2 },
    impulsivity: { answers: [], alpha: 2, beta: 2 },
    lack_of_empathy: { answers: [], alpha: 2, beta: 2 },
    strategic_thinking: { answers: [], alpha: 2, beta: 2 },
    narcissism: { answers: [], alpha: 2, beta: 2 },
    moral_detachment: { answers: [], alpha: 2, beta: 2 },
  };

  for (const ans of answers) {
    categoryMap[ans.category].answers.push(ans);
  }

  const results: CategoryResult[] = [];

  for (const [category, data] of Object.entries(categoryMap)) {
    const cat = category as Category;
    let theta = 0;
    let alpha = data.alpha;
    let betaParam = data.beta;

    for (const ans of data.answers) {
      const q = questions.find((q) => q.id === ans.questionId);
      if (!q) continue;

      const latencyWeight = normalizeLatency(ans.latencyMs);
      const choice = q.choices[ans.choiceIndex];

      const expected = logistic(q.discrimination, q.difficulty, theta);
      const observed = choice.score;
      const learningRate = 0.5;
      theta += learningRate * q.discrimination * (observed - expected);

      const updated = updateBetaPrior(alpha, betaParam, choice.score, choice.irtWeight, latencyWeight);
      alpha = updated.alpha;
      betaParam = updated.beta;
    }

    theta = Math.max(-3, Math.min(3, theta));
    const probability = alpha / (alpha + betaParam);
    const score = Math.round(probability * 100);

    results.push({
      category: cat,
      label: CATEGORY_LABELS[cat],
      score,
      theta: Math.round(theta * 100) / 100,
      probability: Math.round(probability * 1000) / 1000,
      alpha: Math.round(alpha * 100) / 100,
      beta: Math.round(betaParam * 100) / 100,
    });
  }

  return results;
}

export function calculateDiagnosis(answers: Answer[]): DiagnosisResult {
  const categories = calculateCategoryResults(answers);
  const overall = Math.round(
    categories.reduce((sum, c) => sum + c.score, 0) / categories.length
  );
  const dominant = categories.reduce((max, c) => (c.score > max.score ? c : max), categories[0]);

  const adviceMap: Record<Category, string> = {
    cold_rationality:
      "論理的思考は強みですが、時には感情に寄り添うことも大切です。人間関係の潤滑油になる意識を持ちましょう。",
    impulsivity:
      "行動力は魅力ですが、少し立ち止まって考える時間を設けると、より良い結果が得られるでしょう。",
    lack_of_empathy:
      "他者の気持ちを想像する習慣を意識すると、信頼関係が深まります。共感は訓練で育てられます。",
    strategic_thinking:
      "戦略的思考は優秀な武器です。ただし、相手を利用するだけでなく、共に成長する視点も持つとさらに強みになります。",
    narcissism:
      "自信は大切ですが、他者の価値も認めるバランスが長期的な成功につながります。",
    moral_detachment:
      "自由な思考は創造性を生みますが、倫理のラインを意識することで、より持続可能な生き方ができます。",
  };

  return {
    overall,
    categories,
    dominantTrait: dominant.label,
    advice: adviceMap[dominant.category],
  };
}