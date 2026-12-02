import { useState } from "react";

interface Props {
  onStart: () => void;
}

export default function StartScreen({ onStart }: Props) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="max-w-xl w-full bg-slate-800 rounded-2xl shadow-2xl p-8 text-center border border-slate-700">
      <h1 className="text-3xl font-bold mb-4 text-rose-400">
        あなたの隠れサイコパス度診断
      </h1>
      <p className="text-slate-300 mb-6 leading-relaxed">
        この診断は、IRT（項目反応理論）風の重み付けと、
        ベイズ更新風の確率モデルを用いて、
        冷徹な合理性・衝動性・共感の欠如・戦略的思考などを多次元で測定します。
        回答時間もスコアに反映されます。
      </p>
      <div className="bg-slate-900 rounded-lg p-4 mb-6 text-left text-sm text-slate-400 border border-slate-700">
        <p className="mb-2 font-semibold text-slate-200">診断のポイント</p>
        <ul className="list-disc list-inside space-y-1">
          <li>質問数：12問</li>
          <li>回答時間（迷いの度合い）をスコアに反映</li>
          <li>IRT的な難易度・識別力による重み付け</li>
          <li>ベイズ更新風のリアルタイム確率推定</li>
          <li>結果はレーダーチャートで可視化</li>
        </ul>
      </div>
      <label className="flex items-center justify-center gap-2 mb-6 cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="w-4 h-4 accent-rose-500"
        />
        <span className="text-sm text-slate-300">
          診断結果は統計モデルによる推定であり、医学的診断ではないことを理解しました
        </span>
      </label>
      <button
        onClick={onStart}
        disabled={!agreed}
        className={`px-8 py-3 rounded-full font-bold text-lg transition-all ${
          agreed
            ? "bg-rose-500 hover:bg-rose-600 text-white shadow-lg cursor-pointer"
            : "bg-slate-700 text-slate-500 cursor-not-allowed"
        }`}
      >
        診断を開始する
      </button>
    </div>
  );
}