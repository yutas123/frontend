# NextJS Real Estate FRONTEND

**Next.js 15 + Modular Monolith 構成のフロントエンドアプリケーション**

## 1. 目的

本プロジェクトは、Next.js 15.x を用いたフロントエンドを **「明確」なモジュラー構造** で構築・運用するためのWebアプリケーションです。プロジェクト参加者がディレクトリ構成、命名規則、テスト戦略を即座に理解し、迷わず改修できることを目標とします。

## 2. 対象

- フロントエンド開発担当者 / テスト担当
- アーキテクト / コードレビュー担当

## 3. 技術スタック

### 3.1 コアテクノロジー

| 区分             | 技術                | バージョン | 用途                             |
| ---------------- | ------------------- | ---------- | -------------------------------- |
| ランタイム       | Bun                 | 1.2.0+     | JavaScript/TypeScript ランタイム |
| フレームワーク   | Next.js             | 15.3.3     | App Router + Static Export       |
| UI ライブラリ    | Material-UI         | 7.1.1      | デザインシステム                 |
| 状態管理         | Zustand             | 5.0.5      | ストア管理                       |
| データフェッチ   | openapi-react-query | 0.5.0      | OpenAPI統合型安全データフェッチ  |
| フォーム         | React Hook Form     | 7.58.1     | フォーム処理                     |
| スキーマ検証     | Zod                 | 3.25.67    | バリデーション                   |
| API クライアント | openapi-fetch       | 0.14.0     | 型安全な API 呼び出し            |

### 3.2 開発・テストツール

| 区分               | 技術       | バージョン | 用途                       |
| ------------------ | ---------- | ---------- | -------------------------- |
| コンポーネント開発 | Storybook  | 9.0.8      | コンポーネントドキュメント |
| 単体テスト         | Vitest     | 3.2.3      | ユニットテスト             |
| E2E テスト         | Playwright | 1.53.1     | エンドツーエンドテスト     |
| API モック         | Prism      | 5.14.2     | OpenAPI モックサーバー     |
| ビジュアルテスト   | Chromatic  | 13.0.1     | ビジュアルリグレッション   |

## 4. プロジェクト構成

### 4.1 ディレクトリ構造

```txt
src/
├── app/                     # 🔹 Next.js App Router (Provider/Routing)
│   ├── (auth)/              # 認証済みルートグループ
│   │   └── properties/        # 物件管理ページ
│   ├── (public)/            # パブリックルートグループ
│   ├── layout.tsx           # グローバルレイアウト
│   └── template.tsx         # テンプレート
├── modules/                 # 🔹 機能モジュール (ドメイン横断)
│   ├── auth/                # 認証機能モジュール
│   │   ├── components/      # UI コンポーネント
│   │   └── types/           # 型定義
│   ├── pdfViewer/           # PDF ビューア機能
│   │   ├── components/      # UI コンポーネント
│   │   └── types/           # 型定義
├── feature/                 # 🔹 機能モジュール (ドメインベース)
│   └── properties/            # 物件管理機能
│       ├── components/      # UI コンポーネント
│       ├── hooks/           # ビジネスロジック Hook
│       ├── stores/          # 状態管理
│       ├── services/        # API サービス
│       ├── schema/          # バリデーション
│       ├── types/           # 型定義
│       └── index.ts         # Public API
├── shared/                  # 🔹 共通基盤
│   ├── ui/                  # デザインシステム
│   ├── libs/                # ライブラリ
│   │   ├── api/             # OpenAPI クライアント
│   │   └── react-query/     # React Query 設定
│   ├── storybook/           # Storybook 設定
│   └── utils/               # ユーティリティ関数
└── e2e/                     # Playwright E2E テスト
```

### 4.2 キーコンセプト

| キーワード     | 意味                                           | 重要ポイント                                             |
| -------------- | ---------------------------------------------- | -------------------------------------------------------- |
| **App Router** | `src/app/*` にページ/UI を近接配置             | ルーティングの責務に限定し、ビジネスロジックは持たせない |
| **Modules**    | `src/modules/*` ― ドメイン機能の自立モジュール | 他モジュールから独立し、再利用・単体テストしやすく       |
| **Shared**     | `src/shared/*` ― Design System & 基盤 SDK      | どのドメインにも依存しないピュア UI / Infra              |

> **基本原則**: UI とロジックを分離し、ファイル配置は「誰が責任を持つか」で決める

## 5. 開発環境セットアップ

### 5.1 事前準備

| 区分    | 推奨バージョン                     | 備考                |
| ------- | ---------------------------------- | ------------------- |
| OS      | macOS / Windows 11（これから対応） | WSL2 推奨 (Windows) |
| Node.js | 24+                                | Bun を推奨          |
| Bun     | 1.2.0+                             | メインランタイム    |
| Git     | 2.4x+                              | バージョン管理      |

### 5.2 セットアップ手順

```bash
# 1. 依存関係インストール
bun install

# 2. 環境変数設定
cp .env.example .env
# .env ファイルを適切な値に編集

# 3. Playwright ブラウザインストール
bun run setup:playwright

# 4. 開発サーバー起動
bun run dev
```

### 5.3 環境変数設定

プロジェクトでは以下の環境変数を使用します：

#### 必須環境変数

| 変数名 | 説明 | デフォルト値 | 例 |
|--------|------|--------------|-----|
| `NEXT_PUBLIC_API_BASE_URL` | API サーバーのベース URL | `http://localhost:4010` | `https://api.example.com` |

#### オプション環境変数

| 変数名 | 説明 | デフォルト値 | 例 |
|--------|------|--------------|-----|
| `CHROMATIC_PROJECT_TOKEN` | Chromatic ビジュアルテスト用トークン | - | `chpt_xxxxxxxxxxxxxxx` |

#### 環境別設定

```bash
# 開発環境（デフォルト）
NEXT_PUBLIC_API_BASE_URL=http://localhost:4010

# Mock API サーバー使用時
NEXT_PUBLIC_API_BASE_URL=http://localhost:4010

# ステージング環境
NEXT_PUBLIC_API_BASE_URL=https://api-staging.example.com

# 本番環境
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

> **重要**: `.env` ファイルは Git にコミットしないでください。機密情報は `.env.local` を使用してください。

### 5.4 利用可能なコマンド

#### 開発サーバー

```bash
bun run dev                 # Next.js 開発サーバー (localhost:3000)
bun run storybook          # Storybook 開発サーバー (localhost:6006)
bun run mock:api           # Prism Mock API サーバー (localhost:4010)
```

#### ビルド

```bash
bun run build              # Next.js プロダクションビルド
bun run build-storybook    # Storybook ビルド
```

#### テスト

```bash
# 単体テスト (Vitest + Playwright Browser)
bun test                   # 全テスト実行
bun run test-default       # デフォルトプロジェクトテスト
bun run test-storybook     # Storybook プロジェクトテスト

# E2E テスト (Playwright)
bun run test:e2e           # E2E テスト実行
bun run test:e2e:ui        # E2E UI モード (開発推奨)
bun run test:e2e:headed    # E2E ブラウザモード
bun run test:e2e:report    # テストレポート表示
```

#### コード品質

```bash
bun run lint               # ESLint チェック
bun run type-check         # TypeScript 型チェック
```

#### API 開発

```bash
bun run generate:api       # OpenAPI から TypeScript 型生成
```

### 5.5 認証ヘッダー使用方法

本プロジェクトでは、API呼び出し時の認証ヘッダーを自動生成する`header()`関数を提供しています。

#### 基本的な使用方法

```typescript
import { client } from '@/shared/libs/api';
import { header } from '@/shared/libs/api/utils/authHeaders';

// API呼び出し例
const response = await client.GET('/api/v1/properties/{id}', {
  params: {
    path: { id },
    ...header('x-tenant-id', 'x-user-id', 'x-actor-type', 'x-actor-oid'),
  },
});
```

### 5.6 エラーハンドリング使用方法

本プロジェクトでは、統合されたエラーハンドリングシステムを提供しています。

#### エラー表示のパターン

| 用途 | 使用方法 | 説明 |
|------|----------|------|
| **画面全体のエラー表示** | `throw new HttpError(400)` | エラー境界でキャッチされ、専用エラーページを表示 |
| **ユーザー通知** | `useSnackbar` | トースト形式で一時的なエラーメッセージを表示 |
| **専用エラーページ** | `src/app/*.tsx` | 特定のHTTPエラー用の専用ページを作成 |

#### 1. エラーページ表示（Error Boundary）

```typescript
import HttpError from '@/modules/Error/libs/Http';

// 400エラーを発生させる
const handleBadRequest = () => {
  throw new HttpError(400);
};

// 500エラーを発生させる
const handleServerError = () => {
  throw new HttpError(500);
};
```

#### 2. ユーザー通知（Snackbar）

```typescript
import { useSnackbar } from '@/modules/Snackbar';

const MyComponent = () => {
  const { showError, showSuccess, showWarning, openSnackbar } = useSnackbar();

  const handleApiError = async () => {
    try {
      await apiCall();
    } catch (error) {
      // エラー通知
      showError('API呼び出しに失敗しました');
    }
  };

  const handleSuccess = () => {
    // 成功通知
    showSuccess('保存が完了しました');
  };

  const handleWarning = () => {
    // 警告通知
    showWarning('入力内容を確認してください');
  };

  const handleCustom = () => {
    // カスタム通知（自動非表示時間を指定）
    openSnackbar('カスタムメッセージ', 'info', 3000);
  };
};
```

#### 3. 専用エラーページの作成

特定のHTTPエラー用の専用ページを作成する場合：

```typescript
// src/app/not-found.tsx (404エラー)
import { HttpError } from '@/modules/Error/components';

export default function NotFound() {  
  return <HttpError statusCode={404} />;
}
```

```typescript
// src/app/unavailable.tsx (503エラー)
import { HttpError } from '@/modules/Error/components';

export default function Unavailable() {
  return <HttpError statusCode={503} />;
}
```

#### 4. エラー境界での処理

```typescript
// src/app/error.tsx
'use client';
import ErrorPageComponent from '@/modules/Error/components/Page';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return <ErrorPageComponent errorCode={error.message} reset={reset} />;
}
```

#### サポートされるHTTPステータスコード

**重要**: バックエンドと下記のすり合わせが必要（TODO）

| ステータスコード | 説明 | 用途 |
|-----------------|------|------|
| 400 | Bad Request | 不正なリクエスト |
| 401 | Unauthorized | 認証が必要 |
| 403 | Forbidden | アクセス権限なし |
| 404 | Not Found | ページが見つからない |
| 500 | Internal Server Error | サーバー内部エラー |
| 502 | Bad Gateway | ゲートウェイエラー |
| 503 | Service Unavailable | サービス利用不可 |

#### ファイル位置

- **エラークラス**: `src/modules/Error/libs/Http.tsx`
- **エラーコンポーネント**: `src/modules/Error/components/HttpError.tsx`
- **Snackbarフック**: `src/modules/Snackbar/hooks/useSnackbar.ts`

#### Visual Testing

```bash
bun run chromatic          # Chromatic ビジュアルテスト
bun run chromatic:ci       # CI モード
```

## 6. 開発ガイドライン

### 6.1 モジュール設計パターン

各モジュールは以下の 6 層構造に従います：

```typescript
modules/[module-name]/
├── components/     # UI Layer - モジュール固有のコンポーネント
├── hooks/          # Business Logic - モジュール固有のビジネスロジック
├── stores/         # State Management - Zustand ストア
├── services/       # Service Layer - API 呼び出し
├── schema/         # Schema Layer - Zod バリデーション
├── types/          # Type Layer - モジュール固有の型
└── index.ts        # Public API - アプリ内公開インターフェース
```

#### 状態管理の重要な設計ルール

**基本方針**: カスタムHook + openapi-react-query を優先し、データキャッシュは基本的にサーバーサイドで管理する、要件に応じてzustandで対応する

| 状況                     | 推奨アプローチ                        | 配置場所                           | 理由                                 |
| ------------------------ | ------------------------------------- | ---------------------------------- | ------------------------------------ |
| **API データフェッチ**   | openapi-react-query + カスタムHook   | `hooks/useXxx.ts`                  | サーバーステート管理・自動キャッシュ |
| **モジュール内状態**     | useState + カスタムHook               | `hooks/useXxxDialog.ts`            | シンプルで分離された状態管理         |
| **横断的状態 (auth等)**  | Zustand グローバルストア              | `shared/auth/stores/useAuthStore.ts` | アプリ全体で共有が必要               |
| **複数コンポーネント間** | hooks層でContext+Zustandを抽象化      | `hooks/usePdfViewer.ts`            | 6層構造に準拠・ビジネスロジック分離  |

#### 実装例

##### ✅ 推奨: API データフェッチ

```typescript
// modules/properties/hooks/useProperties.ts
import { useQuery } from '@tanstack/react-query';
import { propertyService } from '../services';

export const useProperties = (id: string) => {
  return useQuery({
    queryKey: ['properties', id],
    queryFn: () => propertyService.getProperties(id),
    enabled: !!id,
  });
};
```

##### ✅ 推奨: モジュール内ローカル状態

```typescript
// modules/properties/hooks/usePropertiesDialog.ts
export const usePropertiesDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProperties, setSelectedProperties] = useState<Properties | null>(
    null
  );

  const openDialog = (property: Properties) => {
    setSelectedProperties(property);
    setIsOpen(true);
  };

  return {
    isOpen,
    selectedProperties,
    openDialog,
    closeDialog: () => setIsOpen(false),
  };
};
```

##### ✅ 推奨: 横断的グローバル状態 (認証)

```typescript
// shared/auth/stores/useAuthStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      isAuthenticated: false,
      login: async credentials => {
        const user = await authService.login(credentials);
        set({ user, isAuthenticated: true });
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
);
```

##### ✅ 推奨: 複数コンポーネント間の状態共有

```typescript
// modules/pdfViewer/stores/usePdfViewerStore.ts (Zustand store)
import { create } from 'zustand';

interface PdfViewerState {
  currentPage: number;
  scale: number;
  document: PDFDocument | null;
  setCurrentPage: (page: number) => void;
  setScale: (scale: number) => void;
  setDocument: (doc: PDFDocument) => void;
}

export const usePdfViewerStore = create<PdfViewerState>((set) => ({
  currentPage: 1,
  scale: 1.0,
  document: null,
  setCurrentPage: (currentPage) => set({ currentPage }),
  setScale: (scale) => set({ scale }),
  setDocument: (document) => set({ document }),
}));
```

```typescript
// modules/pdfViewer/hooks/usePdfViewer.ts (Business Logic Layer)
import { createContext, useContext } from 'react';
import { createStore, useStore } from 'zustand';

interface PdfViewerContextState {
  currentPage: number;
  scale: number;
  document: PDFDocument | null;
  setCurrentPage: (page: number) => void;
  setScale: (scale: number) => void;
  setDocument: (doc: PDFDocument) => void;
}

// createStore を使用 (スコープ限定の場合)
const createPdfViewerStore = () => createStore<PdfViewerContextState>((set) => ({
  currentPage: 1,
  scale: 1.0,
  document: null,
  setCurrentPage: (currentPage) => set({ currentPage }),
  setScale: (scale) => set({ scale }),
  setDocument: (document) => set({ document }),
}));

// Context
const PdfViewerContext = createContext<ReturnType<typeof createPdfViewerStore> | null>(null);

// Provider
export const PdfViewerProvider = ({ children }: { children: React.ReactNode }) => {
  const store = createPdfViewerStore();
  return (
    <PdfViewerContext.Provider value={store}>
      {children}
    </PdfViewerContext.Provider>
  );
};

// カスタムHook (Business Logic Layer)
export const usePdfViewer = <T>(selector: (state: PdfViewerContextState) => T): T => {
  const store = useContext(PdfViewerContext);
  if (!store) {
    throw new Error('usePdfViewer must be used within a PdfViewerProvider');
  }
  return useStore(store, selector);
};

// ビジネスロジック抽象化
export const usePdfViewerActions = () => {
  const setCurrentPage = usePdfViewer((state) => state.setCurrentPage);
  const setScale = usePdfViewer((state) => state.setScale);
  const setDocument = usePdfViewer((state) => state.setDocument);

  const goToNextPage = () => {
    const currentPage = usePdfViewer.getState().currentPage;
    const document = usePdfViewer.getState().document;
    if (document && currentPage < document.numPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    const currentPage = usePdfViewer.getState().currentPage;
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return { goToNextPage, goToPrevPage, setScale, setDocument };
};
```

```typescript
// modules/pdfViewer/components/PdfPage.tsx (UI Layer)
import { usePdfViewer, usePdfViewerActions } from '../hooks/usePdfViewer';

const PdfPage = () => {
  const currentPage = usePdfViewer((state) => state.currentPage);
  const { goToNextPage, goToPrevPage } = usePdfViewerActions();

  return (
    <div>
      <div>Page: {currentPage}</div>
      <button onClick={goToPrevPage}>Previous</button>
      <button onClick={goToNextPage}>Next</button>
    </div>
  );
};
```

#### ❌ 避けるべきパターン

```typescript
// ❌ グローバルにAPIデータをキャッシュ
const useGlobalPropertiesStore = create(set => ({
  properties: [],
  fetchProperties: async () => {
    const data = await propertyService.getProperties();
    set({ properties: data }); // サーバーステートをZustandで管理するのは非効率
  },
}));

// ❌ コンポーネント内で直接API呼び出し
const PropertiesList = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    propertyService.getProperties().then(setProperties); // カスタムHookで抽象化すべき
    // or
    client.GET('/properties');
  }, []);
};

// ❌ hooks層を経由せずに直接stores/にアクセス
import { usePdfViewerStore } from '../stores/usePdfViewerStore';

const PdfPage = () => {
  const currentPage = usePdfViewerStore((state) => state.currentPage); // 直接アクセス
  const setCurrentPage = usePdfViewerStore((state) => state.setCurrentPage);
  
  return <div onClick={() => setCurrentPage(5)}>Page: {currentPage}</div>; // ビジネスロジックなし
};
```

### 6.2 命名規則

| 層/フォルダ   | 命名キーワード | 例                  |
| ------------- | -------------- | ------------------- |
| UI Components | `XxxComponent` | `PropertiesList`      |
| Container     | `XxxContainer` | `PropertiesContainer` |
| Hook          | `useXxx`       | `useProperties`       |
| Store         | `useXxxStore`  | `usePropertiesStore`  |
| Service       | `xxxService`   | `propertyService`   |

## 7. テスト戦略

### 7.1 テスト分層アーキテクチャ

```
┌─────────────────┐
│   E2E Tests     │ ← 業務フローのテスト (Playwright)
├─────────────────┤
│ Integration     │ ← 機能モジュール統合テスト
├─────────────────┤
│   Unit Tests    │ ← Hook/Store/Service (Vitest + RTL)
└─────────────────┘
```

### 7.2 カバレッジ目標

| ディレクトリ           | Statement | Branch | Function | 説明                   |
| ---------------------- | --------- | ------ | -------- | ---------------------- |
| `modules｜feature/*/hooks`      | 100%       | 100%    | 100%      | ビジネスロジック中核   |
| `modules｜feature/*/components` | 100%       | 100%    | 100%      | UI コンポーネント      |
| `modules｜feature/*/services`   | 100%       | 100%    | 100%      | API 呼び出し           |
| `shared/ui`            | 100%       | 100%    | 100%      | 共通 UI コンポーネント |
| `shared/utils`         | 100%      | 100%   | 100%     | 純関数必須全カバー     |

### 7.3 テスト実行フロー

```bash
# 開発時の推奨フロー
bun test                   # 単体テスト
bun run test:e2e:ui        # E2E テスト (UI モード)
bun run lint               # コード品質チェック
bun run type-check         # 型チェック
```

## 8 開発フロー

1. **UI 実装**: `shared/ui` に純粋コンポーネント + Storybook
2. **複数のドメインで使うロジック実装**: `modules/<domain>` に hook / store / service
2. **指定のドメインで使うロジック実装**: `feature/<domain>` に hook / store / service
3. **ページ統合**: `app/(domain)/page.tsx` でコンポーネント組み立て
4. **テスト**: 単体テスト → 統合テスト → E2E テスト
5. **品質チェック**: lint / type-check / build 確認

## 9 Gitブランチルール

### 9-1. **前提**

ブランチ名はすべてケバブケースで記述してください。
`{branch-name}_partial/{child-branch-name}`のように細分化し、PRは1つ親のブランチに向けてのみ行います。
最終的には一番上のブランチ（基本タスクであれば`feature/{user-story-name}`）がdevelopにマージされる想定です。

### 9-2. **基本タスク（画面の開発など）**

- `feature/{user-story-name}`
- `feature/{user-story-name}_partial/{task-id}`
- `feature/{user-story-name}_partial/{task-id}_partial/{feature-component-name}`

1つのユーザーストーリーに対して、まず`feature/{user-story-name}`ブランチを作成します。
`{user-story-name}` はfeatureコンポーネントが属するディレクトリ名に置き換わります。
そこからさらにタスクIDのブランチ（UI実装やAPI呼び出し実装などのタスク）を作成し、そこからコンポーネントごとのブランチで作業を行います。

※ 例：物件詳細の場合
`feature/properties-details/`
`feature/properties-details_partial/311`
`feature/properties-details_partial/311_partial/basic-info-drawer`

### 9-3. **デザイン修正、単体テスト不具合修正**

**デザイン修正**
- `designfix/{screen-id}`
- `designfix/{screen-id}_partial/{task-id}`
- `designfix/{screen-id}_partial/{task-id}_partial/{detail}` ← 必要に応じて

**単体テスト不具合修正**
- `bugfix/{feature-component-name}`
- `bugfix/{feature-component-name}_partial/{task-id}`
- `bugfix/{feature-component-name}_partial/{task-id}_partial/{bug-detail}` ← 必要に応じて

デザイン修正および単体テスト不具合修正の場合も、画面もしくはfeatureコンポーネント名でブランチを作成し、その後タスクIDのブランチをさらに派生します。
内容などに応じて、必要であればさらに小さなブランチを切ってもよいものとします。

### 9-4, **結合テスト不具合修正**

- `hotfix/{task-id}`
- `hotfix/{task-id}_partial/{bug-detail}` ← 必要に応じて

結合テスト不具合の対応はhotfixとします。

### 9-5, **共通系タスク**
- `common/{directory-name}`
- `common/{directory-name}_partial/{feature-name}`
