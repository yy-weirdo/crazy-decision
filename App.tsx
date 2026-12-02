import { useState } from "react";
import { Screen, Answer, DiagnosisResult } from "./types";
import StartScreen from "./components/StartScreen";
import QuestionScreen from "./components/QuestionScreen";
import ResultScreen from "./components/ResultScreen";

function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const handleStart = () => {
    setAnswers([]);
    setResult(null);
    setScreen("question");
  };

  const handleFinish = (finalAnswers: Answer[], diagnosis: DiagnosisResult) => {
    setAnswers(finalAnswers);
    setResult(diagnosis);
    setScreen("result");
  };

  const handleRestart = () => {
    setScreen("start");
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {screen === "start" && <StartScreen onStart={handleStart} />}
      {screen === "question" && <QuestionScreen onFinish={handleFinish} />}
      {screen === "result" && result && (
        <ResultScreen result={result} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;