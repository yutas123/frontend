import { describe, it } from 'vitest';

describe('useAddPropertyDialog', () => {
  it('Provider内でフックが正常に動作する', async () => {
    // expected:
    //  1. AddPropertyDialogProvider内でuseAddPropertyDialogを使用
    //  2. openDialog, closeDialog関数が提供される
    //  3. 関数がfunction型である
  });

  it('openDialogを呼び出すとダイアログが開く', async () => {
    // expected:
    //  1. openDialogを実行
    //  2. AddPropertyDialogのopenプロパティがtrueになる
    //  3. ダイアログが画面に表示される
  });

  it('closeDialogを呼び出すとダイアログが閉じる', async () => {
    // expected:
    //  1. ダイアログを開いた状態でcloseDialogを実行
    //  2. AddPropertyDialogのopenプロパティがfalseになる
    //  3. ダイアログが画面から非表示になる
  });

  it('Provider外でフックを使用するとエラーが発生する', async () => {
    // expected:
    //  1. AddPropertyDialogProviderの外でuseAddPropertyDialogを使用
    //  2. "useAddPropertyDialog must be used within a AddPropertyDialogProvider"のエラーが発生
  });

  it('AddPropertyDialogProviderが子コンポーネントをレンダリングする', async () => {
    // expected:
    //  1. AddPropertyDialogProviderに子コンポーネントを渡す
    //  2. 子コンポーネントが正常にレンダリングされる
    //  3. AddPropertyDialogも同時にレンダリングされる
  });
});
