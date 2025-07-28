import { describe, it } from "vitest";

describe('usePropertyDetails', () => {
    it('fetchPropertyDetails: 正常に物件データを取得して状態に反映される', async () => {
      // test_method:
      //   1. fetchPropertyDetails('propertyId') を呼び出す
      // expected:
      //   1. getProperty が1回呼ばれる
      //   2. setPropertyDetails が適切に呼び出され、state に反映される
    });
    it('fetchPropertyDetails: データ取得に失敗した場合にエラーが設定される', async () => {
      // test_method:
      //   1. getProperty が例外を投げるようモックする
      //   2. fetchPropertyDetails を呼び出す
      // expected:
      //   1. エラーがセットされる
      //   2. isLoading が false に戻る
    });
    it('refetchPropertyDetails: propertyId が存在すると fetchPropertyDetails が呼ばれる', async () => {
      // test_method:
      //   1. refetchPropertyDetails を呼び出す
      // expected:
      //   1. 内部で fetchPropertyDetails(propertyId) が呼ばれる
    });
    it('updatePropertyData: 正常に物件データが更新されて state に反映される', async () => {
      // test_method:
      //   1. 任意の data を渡して updatePropertyData を呼び出す
      // expected:
      //   1. updateProperty が呼び出される
      //   2. setPropertyDetails に updatedData が渡される
    });
    it('updatePropertyData: 更新時にエラーが発生するとエラー状態になる', async () => {
      // test_method:
      //   1. updateProperty が throw するようにモックして updatePropertyData を呼ぶ
      // expected:
      //   1. setError にエラーがセットされる
      //   2. console.error が呼ばれる
      //   3. 呼び出し元で catch できるように再throw される
    });
    it('getSummary: サマリー情報が取得できる', () => {
      // test_method:
      //   1. ダミーのサマリーストアを仕込んで getSummary を呼ぶ
      // expected:
      //   1. 状態からサマリーデータが取得される
    });
    it('useEffect: 初回マウント時に fetchPropertyDetails が呼ばれる', () => {
      // test_method:
      //   1. propertyId を渡してフックを初期化する
      // expected:
      //   1. fetchPropertyDetails(propertyId) が呼ばれる
    });
    it('useEffect: propertyId が空の場合 fetchPropertyDetails は呼ばれない', () => {
      // test_method:
      //   1. propertyId に空文字を渡してフックを初期化する
      // expected:
      //   1. fetchPropertyDetails は呼ばれない
    });
});
