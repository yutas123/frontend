import { describe, it } from 'vitest';

describe('DocumentUploadDialog', () => {
  it('フォルダを選択ボタンのクリック', () => {
    // test_method:
    // 1. フォルダ選択ボタンのclickイベントを発火
    // expected:
    // 1. フォルダ選択ダイアログが開くこと
  });

  it('フォルダの選択', () => {
    // test_method
    // 1. addFilesにモック関数を受け取る
    // 2. フォルダ選択ボタンのclickイベントを発火
    // 3. 削除ボタンのclickイベントを発火
    // 4. フォルダを選択
    // expected:
    // 1. 正しく関数が呼び出されること, 引数を正しく受け取ること
  });

  it('ファイルを選択ボタンのクリック', () => {
    // test_method:
    // 1. ファイル選択ボタンのclickイベントを発火
    // expected:
    // 1. ファイル選択ダイアログが開くこと
  });

  it('ファイルの選択', () => {
    // test_method
    // 1. addFilesにモック関数を受け取る
    // 2. ファイル選択ボタンのclickイベントを発火
    // 3. 削除ボタンのclickイベントを発火
    // 4. ファイルを選択
    // expected:
    // 1. 正しく関数が呼び出されること, 引数を正しく受け取ること
  });

  it('ドラッグ&ドロップ', () => {
    // test_method:
    // 1. addFilesにモック関数を受け取る
    // 2. TODO: ???
    // expected
    // 1. 正しく関数が呼び出されること, 引数を正しく受け取ること
  });
});
