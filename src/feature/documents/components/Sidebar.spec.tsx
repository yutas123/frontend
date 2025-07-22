/*
 * case_id: DOC-01-01-D-1
 * case: 絞り込みアイコンをクリックしてパネルを開閉
 * test_method:
 *   1. フィルタアイコンをクリック
 * expected:
 *   1. NarrowDownDrawer が開く
 *   2. 再度クリックすると閉じる
 */

/*
 * case_id: DOC-01-01-D-2
 * case: 絞り込みパネル内「登録日時」入力可能
 * test_method:
 *   1. 絞り込みパネルを開き、登録日時 From/To の DatePicker にフォーカスを当てる
 * expected:
 *   1. 日付選択 UI が開き、年月日を入力できる
 *   2. 入力された日付が表示される
 */

/*
 * case_id: DOC-01-01-D-3
 * case: 絞り込みパネル内「更新日時」入力可能
 * test_method:
 *   1. 絞り込みパネルを開き、更新日時 From/To の DatePicker にフォーカスを当てる
 * expected:
 *   1. 日付選択 UI が開き、年月日を入力できる
 *   2. 入力された日付が表示される
 */

/*
 * case_id: DOC-01-01-D-4
 * case: 絞り込みパネル内「更新者」チェックリスト表示
 * test_method:
 *   1. 絞り込みパネルを開く
 *   2. 任意のチェックボックスにチェックを入れる
 * expected:
 *   1. API から取得した `updatedByName` 一覧が表示される
 *   2. チェックボックスがチェックされる
 */

/*
 * case_id: DOC-01-01-D-8
 * case: 絞り込みパネル「クリア」動作
 * test_method:
 *   1. 絞り込みパネルで任意の条件を入力し「クリア」ボタンをクリック
 * expected:
 *   1. 全ての入力フィールドがリセットされる
 *   2. パネルは開いたままの状態になる
 */

/*
 * case_id: DOC-01-01-D-5
 * case: その他の項目の入力
 * test_method:
 *   1. その他の項目に複数任意のテキストを入力し、都度エンターキーを押下
 *   1. 検索文字列のchipを確認し、隣のバツボタンをクリックする
 * expected:
 *   1. 255文字以内のみ入力できる
 *   2. 入力された検索文字列がchipに表示される
 *   3. 検索文字列にあるバツボタンをクリックすると、該当検索文字列が削除される
 */

/*
 * case_id: DOC-01-01-D-9
 * case: 絞り込みパネル「絞り込む」動作
 * test_method:
 *   1. 絞り込みパネルで全ての条件を入力し「絞り込む」ボタンをクリック
 * expected:
 *   1. `GET /api/v1/documents?...` が正しいクエリパラメータ（propertyId, currentDirectory, createdAtFrom/To, updatedAtFrom/To, otherItems[], updatedBy[]）で呼ばれる
 *   2. DataGrid に絞り込み条件に合致する結果が表示される
 */

