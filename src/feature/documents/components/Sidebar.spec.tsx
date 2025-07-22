import { describe, it } from 'vitest';

describe('書類一覧テーブル – 絞り込みパネル', () => {
  it('絞り込みアイコンをクリックしてパネルを開閉', async () => {
    // case_id: DOC-01-01-D-1
    // expected:
    //   1. NarrowDownDrawer が開く
    //   2. 再度クリックすると閉じる
  });

  it('絞り込みパネル内「登録日時」入力可能', async () => {
    // case_id: DOC-01-01-D-2
    // expected:
    //   1. 日付選択 UI が開き、年月日を入力できる
    //   2. 入力された日付が表示される
  });

  it('絞り込みパネル内「更新日時」入力可能', async () => {
    // case_id: DOC-01-01-D-3
    // expected:
    //   1. 日付選択 UI が開き、年月日を入力できる
    //   2. 入力された日付が表示される
  });

  it('絞り込みパネル内「更新者」チェックリスト表示', async () => {
    // case_id: DOC-01-01-D-4
    // expected:
    //   1. API から取得した `updatedByName` 一覧が表示される
    //   2. チェックボックスがチェックされる
  });

  it('絞り込みパネル「クリア」動作', async () => {
    // case_id: DOC-01-01-D-8
    // expected:
    //   1. 全ての入力フィールドがリセットされる
    //   2. パネルは開いたままの状態になる
  });

  it('その他の項目の入力', async () => {
    // case_id: DOC-01-01-D-5
    // expected:
    //   1. 255文字以内のみ入力できる
    //   2. 入力された検索文字列が Chip に表示される
    //   3. 検索文字列の × ボタンをクリックすると該当項目が削除される
  });

  it('絞り込みパネル「絞り込む」動作', async () => {
    // case_id: DOC-01-01-D-9
    // expected:
    //   1. `GET /api/v1/documents?...` が正しいクエリパラメータ（propertyId, currentDirectory, createdAtFrom/To, updatedAtFrom/To, otherItems[], updatedBy[]）で呼ばれる
    //   2. DataGrid に絞り込み条件に合致する結果が表示される
  });
});
