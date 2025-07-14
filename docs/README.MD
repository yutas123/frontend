# 不動産AI画面設計書

## 基本情報
- **カテゴリー名**: 不動産AI画面設計書

## 画面一覧

### 共通機能
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [CMN-01-01](spec/CMN-01-01.xlsx) | メンテナンス | `/mentainance/` | 2025/7/6 | 項目追加 | |
| [CMN-01-02](spec/CMN-01-02.xlsx) | ソーリーページ | `/unavailable/` | 2025/7/6 | 項目追加 | |
| [LOG-01-01](spec/LOG-01-01.xlsx) | ログイン | `/` | 2025/7/6 | 項目追加 | |

### 共通コンポーネント
| ID | コンポーネント名 | 備考 |
|---|---|---|
| [NAV-01](spec/NAV-01.xlsx) | ナビバー | |

### 物件管理
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [PRP-01-01](spec/PRP-01-01.xlsx) | 物件一覧 | `/properties/` | 2025/7/6 | 新規作成 | |
| [PRP-02-01](spec/PRP-02-01.xlsx) | 物件詳細｜概要 | `/properties/summary/?property_id=xxxxx` | 2025/7/6 | 新規作成 | |
| [PRP-02-02](spec/PRP-02-02.xlsx) | 物件詳細｜詳細 | `/properties/details/?property_id=xxxxx` | 2025/7/6 | 新規作成 | |

### 検索機能
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [SRC-01-01](spec/SRC-01-01.xlsx) | 全文検索 | `/properties/search/` | 2025/7/6 | 項目追加 | |
| [SRC-02-01](spec/SRC-02-01.xlsx) | AIアシスタント | `/ai-assistant/` | 2025/7/6 | 項目追加 | |

### 書類管理
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [DOC-01-01](spec/DOC-01-01.xlsx) | 書類一覧 | `/properties/documents/?property_id=xxxxx` | | | モーダル:<br>・DOC-01-02_書類アップロードモーダル<br>・DOC-01-03_書類移動モーダル |
| [DOC-04-01](spec/DOC-04-01.xlsx) | リスク一覧 | `/properties/risks/?property_id=xxxxx` | | | |
| [DOC-03-01](spec/DOC-03-01.xlsx) | 不足書類一覧 | `/properties/missing-documents/?property_id=xxxxx` | | | 「_」より「-」を使用する理由: [Google URL Structure](https://developers.google.com/search/docs/crawling-indexing/url-structure) |
| [DOC-02-01](spec/DOC-02-01.xlsx) | 書類詳細 | `/properties/documents/details/?property_id=xxxxx&document_id=xxxxx` | | | |

### 必要書類
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [REQ-01-01](spec/REQ-01-01.xlsx) | 必要書類一覧 | `/requesting-documents/` | | | モーダル機能あり:<br>・REQ-01-02_必要書類詳細モーダル |

### ユーザー管理
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [USR-01-01](spec/USR-01-01.xlsx) | ユーザー一覧 | `/user/` | | | モーダル機能あり:<br>・USR-02-02_ユーザー編集モーダル |
| [USR-02-01](spec/USR-02-01.xlsx) | ユーザー詳細 | `/user/details/?user_id=xxxxx` | | | |

### 通知機能
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [NTF-01-01](spec/NTF-01-01.xlsx) | 通知一覧 | `/notifications/` | | | |

### テナント管理
| ID | 画面名 | URL | 最終更新日 | 更新内容 | 備考 |
|---|---|---|---|---|---|
| [TNT-01-01](spec/TNT-01-01.xlsx) | テナント詳細 | `/tenant` | | | モーダル機能あり:<br>・TNT-02-01 API連携モーダル_SPO<br>・TNT-02-02 API連携モーダル_BOX |

---

*最終更新: 2025年7月8日*