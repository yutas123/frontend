import { describe, it } from 'vitest';

describe('書類一覧テーブル-パンくず', () => {
  it('パンくずリストに「書類一覧」クリックとルートフォルダで表示更新', async () => {
    // case_id: DOC-01-01-A-1
    // expected:
    //  1. `GET /api/v1/documents?propertyId=ABC123&currentDirectory=%2F` が呼ばれる
    //  2. DataGrid にルートフォルダ内のアイテムがすべて表示される
  });
  it('パンくずリストでフォルダ階層をクリックすると API コールと表示が更新される', async () => {
    // case_id: DOC-01-01-A-2
    // expected:
    //   1. `GET /api/v1/documents?propertyId=ABC123&currentDirectory=%2Fcontracts%2F契約関連` が呼ばれる
    //   2. テーブルに該当フォルダ内アイテムのみ表示される
  });
});
