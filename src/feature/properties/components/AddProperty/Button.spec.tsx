import { describe, it } from 'vitest';
import AddPropertyButton from './Button';

describe('AddPropertyButton', () => {
  it('ボタンがレンダリングされ、「物件登録」テキストが表示される', async () => {
    // expected:
    //  1. ボタンコンポーネントがレンダリングされる
    //  2. 「物件登録」のテキストが表示される
  });

  it('ボタンクリック時にopenDialogが呼び出される', async () => {
    // expected:
    //  1. ボタンをクリックする
    //  2. useAddPropertyDialogのopenDialogが呼ばれる
    //  3. ダイアログが開く
  });

  it('useAddPropertyDialogが利用できない場合エラーが発生する', async () => {
    // expected:
    //  1. Providerの外でボタンを使用した場合
    //  2. エラーが発生する
  });
});
