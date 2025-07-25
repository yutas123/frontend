import { describe, it } from 'vitest';

describe('DocumentUploadDialog', () => {
  it('モーダルの描画', () => {
    // expected:
    // 1. 書類アップロードモーダルがDOM上に存在すること
    // ※自身は開閉状態を持たないため、ここでは表示されることのみテスト想定（不要かも？）
  });

  it('キャンセルボタンのクリック', () => {
    // test_method:
    // 1. propsでモック関数をonClose()に受け取る
    // 2. キャンセルボタンのclickイベントを発火
    // expected:
    // 1. 正しく関数が呼び出されること
  });

  it("status='ready'でアップロード前表示", () => {
    // test_method:
    // 1. statusが初期状態で"ready"であることを確認
    // expected:
    // 1. アップロード前の表示の要素がDOM上に存在すること
  });

  it('アップロードボタンのクリック', () => {
    // test_method:
    // 1. fileListに一件以上ファイルを追加
    // 2. アップロードボタンのclickイベントを発火
    // expected
    // 1. statusが"inProgress"に書き換わること
    // 2. アップロード中の表示の要素がDOM上に存在すること
    // 3. "POST /api/v1/qs/publishUploadUrl"が呼ばれる
    // 4. レスポンスのuploadUrlにファイルアップロードのリクエスト
    // 5. プログレスバーに進捗が描画されること
    // 6. アップロードが完了したらstatusが"completed"に書き換わること
    // 7. アップロード完了の表示の要素がDOM上に存在すること
  });
});
