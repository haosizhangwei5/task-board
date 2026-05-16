# task-board

タスク管理ボードアプリケーション。

## 技術スタック

- **フレームワーク**: React + Vite
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS (予定)

## プロジェクト構成

```
src/
  components/   # 再利用可能なUIコンポーネント
  pages/        # ページレベルコンポーネント
  hooks/        # カスタムフック
  types/        # TypeScript型定義
  utils/        # ユーティリティ関数
```

## 開発コマンド

```bash
npm install       # 依存関係インストール
npm run dev       # 開発サーバー起動
npm run build     # プロダクションビルド
npm run preview   # ビルド結果のプレビュー
npm run lint      # Lintチェック
npm run typecheck # 型チェック
```

## Git 運用ルール

**コードを変更するたびに必ずGitHubへプッシュすること。**

具体的な手順:

1. 変更をステージング: `git add <変更ファイル>`
2. コミット: `git commit -m "<メッセージ>"`
3. プッシュ: `git push origin <ブランチ名>`

### コミットメッセージ規則

```
feat: 新機能追加
fix: バグ修正
refactor: リファクタリング
style: スタイル変更（ロジック変更なし）
docs: ドキュメント更新
test: テスト追加・修正
chore: ビルド設定・依存関係の更新
```

### ブランチ戦略

- `main`: プロダクション用。直接プッシュ禁止
- `develop`: 開発のベースブランチ
- `feature/<name>`: 機能開発用（develop からブランチ）
- `fix/<name>`: バグ修正用

### 注意事項

- 秘密情報（APIキー、トークン等）は絶対にコミットしない
- `.env` ファイルは `.gitignore` に含める
- プッシュ前に `npm run typecheck` と `npm run lint` を通すこと

## コーディング規約

- コンポーネントは関数コンポーネント（アロー関数）で書く
- `any` 型は使用禁止。型が不明な場合は `unknown` を使う
- ファイル名はコンポーネントが PascalCase、それ以外は camelCase
- コメントは「なぜ」そうするかを書く。「何をしているか」はコードで表現する
