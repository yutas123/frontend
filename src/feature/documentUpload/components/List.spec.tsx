import { describe, it } from 'vitest';

describe('DocumentUploadDialog', () => {
  it('filesで受け取った値の一覧表示', () => {
    // test_method:
    // 1. propsのfilesにUploadFile型の値をn個セット
    // expected:
    // 1. 正しく描画されること
  });

  it('削除ボタンのクリック', () => {
    // test_method
    // 1. propsでモック関数をremoveFile()に受け取る
    // 2. 削除ボタンのclickイベントを発火
    // expected:
    // 1. 正しく関数が呼び出されること
  });

  it('isReady=falseの表示', () => {
    // test_method:
    // 1. propsのisReadyにfalseを受け取る
    // expected
    // 1. アップロード前の表示になること
  });

  it('isReady=trueの表示', () => {
    // test_method:
    // 1. propsのisReadyにtrueを受け取る
    // expected
    // 1. アップロード中の表示になること
  });

  it('プログレスバーの動作', () => {
    // test_method:
    // 1. propsのfilesにUploadFile型の値をn個セット
    // 2. propsのisReadyにtrueを受け取る
    // 3. files[n]のprogressに0-100の値をセット
    // expected
    // 1. プログレスバーがそれぞれ正しく表示されること
  });
});
