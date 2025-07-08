# Feature開発フロー

## Sprint全体スケジュール

```mermaid
gantt
    title Feature開発 2週間Sprint
    dateFormat  X
    axisFormat %w

    section 第1週 (設計・実装)
    画面項目書作成       :active, spec, 0, 3d
    画面項目書レビュー   :review1, after spec, 2d
    Feature実装         :crit, dev, 0, 5d
    WIP PR・継続レビュー :crit, wip, 0, 5d

    section 第2週 (テスト・統合)
    test.yaml作成       :yaml, 5, 2d
    テスト設計レビュー   :review2, after yaml, 1d
    単体テスト実装       :test, after review2, 1d
    最終レビュー・統合   :merge, after test, 1d
    Feature実装         :crit, dev, 0, 5d
    WIP PR・継続レビュー :crit, wip, 0, 5d
```

## 開発フロー詳細

```mermaid
sequenceDiagram
    participant Dev as 開発者
    participant Check as 仕様確認
    participant Spec as 画面項目書
    participant Reviewer as レビュアー
    participant TestSpec as test.yaml
    participant AI as 生成AI/テスター
    participant Git as Git/GitHub

    %% 第1週: 設計・実装フェーズ
    Note over Dev, Git: 第1週: 設計・実装
    Dev->>Check: 仕様確認（figma｜機能一覧｜openapi）
    Dev->>Spec: 画面項目書作成
    Note over Spec: 使用するコンポーネント<br/>インタラクション定義<br/>状態管理設計<br/>使用するAPI

    Spec->>Reviewer: 画面項目書レビュー依頼
    Reviewer->>Dev: レビューフィードバック
    Dev->>Spec: 画面項目書修正
    Reviewer->>Dev: 承認

    Dev->>Git: feature/xxxブランチで実装開始
    Note over Dev: 画面項目書を参照しながら<br/>コンポーネント実装
    Dev->>Reviewer: WIP PR作成・継続的レビュー依頼
    Reviewer->>Dev: 実装中フィードバック
    Dev->>Git: フィードバック反映・実装継続

    %% 第2週: テスト・統合フェーズ
    Note over Dev, Git: 第2週: テスト・統合
    Dev->>TestSpec: test.yaml作成
    Note over TestSpec: テスト項目定義<br/>期待動作記述<br/>エッジケース整理

    TestSpec->>Reviewer: テスト設計レビュー
    Reviewer->>Dev: テスト設計承認

    Dev->>AI: 生成AI/手動でテスト実装
    AI->>Git: .test.ts作成

    Git->>Dev: テスト実行・確認
    Dev->>Git: developにPR作成
    Git->>Reviewer: 最終レビュー
    Reviewer->>Git: マージ承認
```

## 成果物定義

### 画面項目書

- **場所**: `docs/specs/[feature-name].md`
- **内容**:
  - Figmaデザインスクショ
  - 項目振り分け
  - URL
  - I/O
  - 使用するコンポーネント仕様
  - HTML属性
  - バリデーション
  - 状態管理設計
  - インタラクション定義
  - 使用するAPI仕様

### WIP PR

- **場所**: `feature/xxx`ブランチ
- **内容**: 画面項目書に基づく実装 + 継続的レビュー

### test.yaml

- **場所**: `src/modules/[feature]/tests/[ComponentName].test.yaml`
- **内容**:
  - テスト項目定義
  - 期待動作記述
  - エッジケース整理
  - Mock データ仕様

### 単体テスト

- **場所**: `src/modules/[feature]/components/[ComponentName].test.tsx`
- **作成方法**: 生成AI or 手動実装
- **基準**: test.yamlに基づく完全カバレッジ

## Sprint運用ルール

- **第1週末**: 画面項目書レビュー完了必須
- **第2週初**: test.yaml作成開始
- **第2週末**: develop統合完了目標
- **レビュー**: 各フェーズで必須実施
- **AI活用**: テスト生成で効率化推進
