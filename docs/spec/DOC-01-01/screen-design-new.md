* **A. パンくずリスト**

  * 項目種別：Feature Component
  * Attribute：-
  * コンポーネント：Breadcrumbs
  * **A‑1. 書類一覧トップタイトル**
    * I/O：I
    * Attribute：`data-id-spec:DOC-01-01-A-1`
    * 動作仕様：書類一覧トップへ遷移
    * API：`GET /api/v1/qs/searchDocuments`
    * Request：`propertyId`、`currentDirectory="/"`
    * 呼び出しタイミング：onClick
  * **A‑2. フォルダ**
    * I/O：-
    * Attribute：-
    * **A‑2‑1. 親フォルダ**
      * I/O：I
      * Attribute：`data-id-spec:DOC-01-01-A-2`
      * onMount：データ取得開始
      * onClick：パンくずのフォルダ階層が現在のフォルダのファイルパスを表示／該当フォルダのファイルをテーブルに表示
      * API：`GET /api/v1/qs/searchDocuments`
      * Request：`propertyId`、`currentDirectory`
      * 呼び出しタイミング：onClick
  * **A‑2‑2. 現在のフォルダ**
    * I/O：-
    * Attribute：-
* **B. 書類一覧テーブル**

  * 項目種別：Feature Component
  * Attribute：`data-id-spec:DOC-01-01-B-0`
  * コンポーネント：DataGrid
  * 呼び出しタイミング：onMount／データ取得開始
  * API：`GET /api/v1/qs/searchDocuments`
  * Request：`propertyId`、`currentDirectory`
  * **B‑1. テーブルヘッダー**
    * I/O：-
    * MUIコンポーネント
    * 列：種類(type)、名前(name)、登録日時(createdAt)、最終更新日時(updatedAt)、更新者(updatedByName)
  * **B‑2. フォルダアイコン**
    * I/O：O
    * MUIコンポーネント
  * **B‑3. フォルダ**
    * I/O：I/O
    * Attribute：`data-id-spec:DOC-01-01-B-3`
    * MUIコンポーネント
    * onClick：フォルダ一覧へ遷移
    * API：`GET /api/v1/qs/searchDocuments`
    * Request：`propertyId`、`currentDirectory`
    * 呼び出しタイミング：onClick
  * **B‑4. ファイルアイコン**
    * I/O：O
    * MUIコンポーネント
  * **B‑5. ファイル・遷移アイコン**
    * I/O：I/O
    * MUIコンポーネント
    * onClick：書類詳細画面へ遷移
  * **B‑6. 3点アイコン**
    * I/O：I
    * Attribute：`data-id-spec:DOC-01-01-B-6`
    * MUIコンポーネント
    * onClick：操作パネルを表示
  * **B‑7. 全て選択**
    * I/O：I
    * Attribute：`data-id-spec:DOC-01-01-B-0`
    * DataGridの選択機能使用
    * onClick：全てのアイテムにチェックを入れる・解除
  * **B‑8. 個別選択**
    * I/O：I
    * Attribute：`data-id-spec:DOC-01-01-B-0`
    * DataGridの選択機能使用
    * onClick：該当アイテムにチェックを入れる・解除
  * **B‑9. 登録日時**
    * I/O：O
    * MUIコンポーネント
  * **B‑10. 最終更新日時**
    * I/O：O
    * MUIコンポーネント
  * **B‑11. 更新者**
    * I/O：O
    * MUIコンポーネント
* **C. 操作パネル**

  * 項目種別：Feature Component
  * コンポーネント：Menu
  * **C‑1. 名前を変更**
    * I/O：I
    * MUIコンポーネント
    * onClick：名前変更ダイアログを開く
    * 備考：※複数選択時非表示
  * **C‑2. 移動**
    * I/O：I
    * MUIコンポーネント
    * onClick：移動ダイアログを開く
  * **C‑3. 削除**
    * I/O：I
    * MUIコンポーネント
    * onClick：書類削除ダイアログを開く
* **D. 絞り込み**

  * 項目種別：Feature Component
  * コンポーネント：NarrowdownDrawer
  * 備考：共通コンポーネント使用
  * **D‑1. 絞り込みアイコン**
    * I/O：-
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-1`
    * コンポーネント：Narrowdown
    * onClick：絞り込みパネルを表示
  * **D‑2. 登録日時**
    * I/O：-
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-2`
    * 型：日付
    * onFocus：入力可能
  * **D‑3. 更新日時**
    * I/O：-
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-3`
    * 型：日付
    * onFocus：入力可能
  * **D‑4. 更新者**
    * I/O：O
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-4`
    * 型：更新者名前
    * onClick：チェックを入れる・解除
  * **D‑5. その他の項目**
    * I/O：-
    * 項目種別：Feature Component
    * Attribute：`data-id-spec:DOC-01-01-D-5`
    * 型：string (255文字)
    * onFocus：入力可能
    * 備考：共通コンポーネント使用
  * **D‑6. 検索文字列**
    * I/O：O
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-5`
  * **D‑7. 検索文字列を削除**
    * I/O：-
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-5`
    * onClick：検索文字列を削除する
  * **D‑8. クリアボタン**
    * I/O：-
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-8`
    * onClick：全ての入力をクリアする
  * **D‑9. 絞り込みボタン**
    * I/O：I
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-9`
    * onClick：入力内容よりフォルダ・ファイルを絞り込む
    * API：`GET /api/v1/qs/searchDocuments`
    * Request：`propertyId`、`otherItems`、`currentDirectory`、`updatedAtFrom`、`updatedAtTo`、`createdAtFrom`、`createdAtTo`、`updatedBy`
    * 備考：絞り込み条件をstoreに保存。再度パネル開く時、条件が残る。
  * **D‑10. 閉じるボタン**
    * I/O：I
    * 項目種別：MUI
    * Attribute：`data-id-spec:DOC-01-01-D-1`
    * onClick：絞り込みパネルを閉じる
* **E. 書類なし画面**

  * 項目種別：MUI
  * Attribute：`data-id-spec:DOC-01-01-E-0`
  * コンポーネント：Box
  * **E‑1. アップロードボタン**
    * I/O：I
    * 項目種別：Feature Component
    * Attribute：`data-id-spec:DOC-01-01-E-1`
    * onClick：アップロードダイアログを表示
* **F. 解析中表示**

  * 項目種別：MUI
  * コンポーネント：Box
  * 備考：UIのみ実装、仕様今後確認
