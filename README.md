# あなたの隠れサイコパス度診断

心理学・行動経済学の裏付けをもとに、IRT（項目反応理論）風の重み付けとベイズ更新風の確率モデルを用いた、本格的な深層心理・特性診断Webアプリです。

## 概要

このアプリは、ブラウザ側だけで完結する完全なフロントエンドアプリです。サーバーや外部APIとの通信は一切行わず、React + TypeScript + Tailwind CSS + Vite で構築されています。

単なる「おふざけの心理テスト」ではなく、以下の統計・確率モデルを組み込んだ本格的なロジックを採用しています。

- **IRT（項目反応理論）風のパラメータ**: 各質問に「難易度（b）」と「識別力（a）」を持たせ、2PLロジスティック関数に基づいて能力値（theta）を推定します。
- **ベイズ更新風の仕組み**: 各カテゴリーに Beta 事前分布を設定し、回答ごとに事後分布を更新。事後確率の期待値をスコア化します。
- **回答時間の活用**: `performance.now()` で取得した回答レイテンシー（ミリ秒）を「迷いの度合い」として正規化し、スコア計算に反映します。

## 診断される6つの次元

| カテゴリー | 日本語名 | 測定内容 |
| :--- | :--- | :--- |
| `cold_rationality` | 冷徹な合理性 | 感情に左右されず論理だけで判断する傾向 |
| `impulsivity` | 衝動性 | 即興的・短絡的な行動を取る傾向 |
| `lack_of_empathy` | 共感の欠如 | 他者の感情に共感しにくい傾向 |
| `strategic_thinking` | 戦略的思考 | 状況を計算し有利な立場を取ろうとする傾向 |
| `narcissism` | 自己愛性 | 自己中心的・他者の評価に無頓着な傾向 |
| `moral_detachment` | 道徳的無関心 | ルールや倫理に対する無関心・罪悪感の希薄さ |

## 技術スタック

| 技術 | 用途 |
| :--- | :--- |
| React 18 | UI フレームワーク |
| TypeScript | 型安全な開発 |
| Tailwind CSS | スタイリング |
| Vite | ビルドツール |
| Recharts | レーダーチャート描画 |

## ディレクトリ構成

```text
.
├── src/
│   ├── components/
│   │   ├── StartScreen.tsx      # 診断開始画面
│   │   ├── QuestionScreen.tsx   # 質問進行画面（タイマー付き）
│   │   └── ResultScreen.tsx     # 結果表示画面（レーダーチャート含む）
│   ├── data/
│   │   └── questions.ts         # 質問データ（IRTパラメータ付き）
│   ├── types/
│   │   └── index.ts             # TypeScript 型定義
│   ├── utils/
│   │   └── calculate.ts         # 統計スコア・確率計算ロジック
│   ├── App.tsx                  # メインアプリコンポーネント
│   ├── main.tsx                 # エントリーポイント
│   └── index.css                # Tailwind ディレクティブ
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
