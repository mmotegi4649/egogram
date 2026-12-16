# エゴグラム診断（教育用）

50問の質問に10段階で答えると、5つの自我状態（CP / NP / A / FC / AC）の傾向をグラフとコメントで表示する、学習用のエゴグラム診断アプリです。結果はA4両面2ページで印刷・PDF保存できます。

公開URL: https://mmotegi4649.github.io/egogram/

- スマホではタップ、パソコンでは左右の矢印キー＋Enterで回答できます。
- 端末のライト／ダークモードどちらでも表示できます（結果レポートは印刷物と同じ白い紙で表示）。
- ホーム画面に追加すると、アプリとしてアイコン付きで起動できます（PWA）。

## 開発

```bash
npm install
npm run dev      # 開発サーバー
npm run build    # dist/ にビルド
npm run lint
```

`main` ブランチに push すると、GitHub Actions で GitHub Pages に自動デプロイされます。

## ファイル構成

```
src/
  App.tsx                画面の切り替えと回答データの管理
  index.css              色テーマ・レイアウト・印刷用スタイル
  screens/               各画面（スタート／質問／確認／結果）
  components/            ヘッダー、折れ線グラフ
  hooks/useKeydown.ts    キーボード操作
  data/questions.ts      質問文と尺度
  data/egoStates.ts      結果レポートの「５つの自我状態」解説
  utils/diagnosis.ts     得点計算と診断コメント
public/                  イラスト・アプリアイコン
src-tauri/               デスクトップアプリ版（Tauri）
```

アプリアイコンを変えるときは `public/icon-192.png`・`icon-512.png`・`apple-touch-icon.png`（180×180）・`favicon-32.png` を差し替えてください。
