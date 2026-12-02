import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { DiagnosisResult } from "../types";

interface Props {
  result: DiagnosisResult;
  onRestart: () => void;
}

export default function ResultScreen({ result, onRestart }: Props) {
  const chartData = result.categories.map((c) => ({
    subject: c.label,
    A: c.score,
    fullMark: 100,
  }));

  return (
    <div className="max-w-3xl w-full bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
      <h2 className="text-2xl font-bold text-center mb-2 text-rose-400">
        診断結果
      </h2>
      <p className="text-center text-slate-400 mb-6">
        総合サイコパス傾向スコア
      </p>
      <div className="text-center mb-8">
        <span className="text-5xl font-bold text-white">{result.overall}</span>
        <span className="text-xl text-slate-400"> / 100</span>
      </div>

      <div className="h-80 mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="#475569" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#94a3b8", fontSize: 10 }} />
            <Radar
              name="あなたのスコア"
              dataKey="A"
              stroke="#f43f5e"
              strokeWidth={2}
              fill="#f43f5e"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {result.categories.map((cat) => (
          <div key={cat.category} className="bg-slate-900 rounded-lg p-4 border border-slate-700">
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-slate-200">{cat.label}</span>
              <span className="text-rose-400 font-bold">{cat.score}点</span>
            </div>
            <div className="text-xs text-slate-400 space-y-1">
              <div className="flex justify-between">
                <span>IRT能力値(theta):</span>
                <span>{cat.theta}</span>
              </div>
              <div className="flex justify-between">
                <span>事後確率:</span>
                <span>{(cat.probability * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Alpha:</span>
                <span>{cat.alpha}</span>
              </div>
              <div className="flex justify-between">
                <span>Beta:</span>
                <span>{cat.beta}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-lg p-5 border border-slate-700 mb-6">
        <p className="text-sm text-slate-400 mb-1">優位特性</p>
        <p className="text-lg font-bold text-white mb-3">{result.dominantTrait}</p>
        <p className="text-sm text-slate-300 leading-relaxed">{result.advice}</p>
      </div>

      <div className="text-center">
        <button
          onClick={onRestart}
          className="px-8 py-3 rounded-full font-bold text-lg bg-rose-500 hover:bg-rose-600 text-white shadow-lg transition-all"
        >
          もう一度診断する
        </button>
      </div>
    </div>
  );
}