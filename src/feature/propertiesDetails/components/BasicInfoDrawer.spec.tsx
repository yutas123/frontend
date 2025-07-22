// テスト対象
// /feature/propertiesDetails/components/BasicInfoDrawer.tsx

// 【項目観点】
//   1. ダイアログコンポーネントがレンダリングされる
//   テスト条件:
//   - open: true でダイアログを開いた状態
//   - onCloseに偽の関数を渡す
//   確認内容:
//   - コンポーネントが何かしらのDOM要素を生成すること
//   - container.firstChildが存在すること（nullでない）

//   2. ダイアログが閉じているときは非表示になる
//   テスト条件:
//   - open: false でダイアログを閉じた状態
//   - onCloseに偽の関数を渡す
//   確認内容:
//   - コンポーネントがDOM要素を生成しないこと
//   container.firstChildが存在しないこと（null/undefined）

//   3. onCloseプロパティが関数として呼び出し可能
//   テスト条件:
//   - open: true でダイアログを開いた状態
//   - onCloseにモック関数を渡す
//   確認内容:
//   - onClose が関数であること（typeof mockOnClose === 'function'）
//   - ボタンクリックなどで mockOnClose が実行されること

//   4. 編集モードでテキストフィールドとセレクトが表示される
//   テスト条件:
//   - mode: 'edit' で描画
//   確認内容:
//   - TextField が物件名や備考などに対して表示される
//   - Select が status や dropReason に対して表示される

//  5. 表示モードで ReadOnly 表示になる
//  テスト条件:
//  - mode: 'view' で描画
//  確認内容:
//  - ReadOnly コンポーネントが各項目に対応して表示される
//  - テキストフィールドやセレクトは出現しない

//  6. 保存処理が呼び出される
//  テスト条件:
//  - mode: 'edit'
//  - formData.propertyName を適切に入力
//  - update をモック化
//  確認内容:
//  - 保存 ボタンをクリックすると update() が1回呼び出される
//  - 正しい引数で update() が呼ばれている

//  7. 必須バリデーションが機能する
//  テスト条件:
//  - formData.propertyName = '' の状態で保存
//  確認内容:
//  - propertyNameError が true になる
//  - エラー表示がされる（helperText が表示）

//  8. 各選択肢がレンダリングされている（Select系）
//  テスト条件:
//  - mode: 'edit'
//  確認内容:
//  - source / status / dropReason 各フィールドに定義された選択肢が <MenuItem> として描画される
