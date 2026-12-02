import { useState, useRef, useCallback } from "react";
import { Answer, DiagnosisResult } from "../types";
import { questions } from "../data/questions";
import { calculateDiagnosis } from "../utils/calculate";

interface Props {
  onFinish: (answers: Answer[], result: DiagnosisResult) => void;
}

export default function QuestionScreen({ onFinish }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [fade, setFade] = useState(true);
  const startTimeRef = useRef<number>(performance.now());

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleSelect = useCallback(
    (choiceIndex: number) => {
      const latencyMs = performance.now() - startTimeRef.current;
      const q = currentQuestion;
      const choice = q.choices[choiceIndex];

      const newAnswer: Answer = {
        questionId: q.id,
        choiceIndex,
        score: choice.score,
        latencyMs,
        category: q.category,
      };

      const nextAnswers = [...answers, newAnswer];
      setAnswers(nextAnswers);

      if (currentIndex + 1 < questions.length) {
        setFade(false);
        setTimeout(() => {
          setCurrentIndex((prev) => prev + 1);
          startTimeRef.current = performance.now();
          setFade(true);
        }, 200);
      } else {
        const diagnosis = calculateDiagnosis(nextAnswers);
        onFinish(nextAnswers, diagnosis);
      }
    },
    [answers, currentIndex, currentQuestion, onFinish]
  );

  return (
    <div className="max-w-2xl w-full bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
      <div className="w-full bg-slate-700 rounded-full h-3 mb-6 overflow-hidden">
        <div
          className="bg-rose-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between text-sm text-slate-400 mb-6">
        <span>
          質問 {currentIndex + 1} / {questions.length}
        </span>
        <span className="uppercase tracking-wider text-xs">{currentQuestion.category}</span>
      </div>

      <div
        className={`transition-opacity duration-200 ${fade ? "opacity-100" : "opacity-0"}`}
      >
        <h2 className="text-xl font-semibold mb-8 text-slate-100 leading-relaxed">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3">
          {currentQuestion.choices.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className="w-full text-left px-5 py-4 rounded-xl bg-slate-700 hover:bg-slate-600 border border-slate-600 hover:border-rose-400 transition-all text-slate-200"
            >
              <span className="inline-block w-6 font-bold text-rose-400">
                {idx + 1}.
              </span>
              {choice.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}