// テスト対象
// /feature/propertiesDetails/components/BasicInfoDrawer.tsx

import { describe, it } from "vitest";

describe('基本情報編集モーダル', () => {
    it('open=trueのときにモーダルが表示される', async () => {
        // test_method:
        //   1. 基本情報ボタンをクリックする
        // expected:
        //   1. 基本情報編集モーダルが表示される
    });
    it('open=falseのときにモーダルが非表示になる', async () => {
        // test_method:
        //   1. 基本情報編集モーダルの×ボタンをクリックする
        // expected:
        //   1. 基本情報編集モーダルが非表示になる
    });
    it('編集モードのときにテキストフィールドとセレクトが表示される', async () => {
        // test_method:
        //   1. mode: 'edit' で描画
        // expected:
        //   1. TextField が物件名や備考などに対して表示される
        //   2. Select が status や dropReason に対して表示される
    });
    it('表示モードのときにReadOnly表示になる', async () => {
        // test_method:
        //   1. mode: 'view' で描画
        // expected:
        //   1. ReadOnly コンポーネントが各項目に対応して表示される
        //   2. テキストフィールドやセレクトは出現しない
    });
    it('保存処理が呼び出される', async () => {
        // test_method:
        //   1. formData.propertyName を適切に入力する
        //   2. 保存 ボタンをクリックする
        // expected:
        //   1. 保存 ボタンをクリックすると update() が1回呼び出される
        //   2. テキストフィールドやセレクトは出現しない
    });
    it('必須バリデーションが機能する', async () => {
        // test_method:
        //   1. formData.propertyName = '' の状態で保存ボタンをクリックする
        // expected:
        //   1. propertyNameError が true になる
        //   2. エラー表示がされる（helperText が表示）
    });
})