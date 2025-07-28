import { describe, it } from 'vitest';

describe('物件詳細-sideNaviList', () => {
  it('選択されたタブに応じて遷移する', async () => {
    // expected:
    //  const expected = [
    //   ['物件情報(土地)', '/base/properties/details/land/?property_id=PROP123'],
    //   ['物件情報(建物)', '/base/properties/details/building/?property_id=PROP123'],
    //   ['レントロール',   '/base/properties/details/rent-roll/?property_id=PROP123'],
    //   ['収支管理',       '/base/properties/details/operating-statement/?property_id=PROP123'],
    //   ['保守点検',       '/base/properties/details/maintenance-inspection/?property_id=PROP123'],
    // ]
  });

  it('property_idがない場合404/エラーページ表示', async () => {
    // expected:
    //   1. 404ページ/エラー表示
  });
});
