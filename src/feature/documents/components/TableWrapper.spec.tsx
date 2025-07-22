import { describe, it } from 'vitest';

describe('書類一覧テーブル-TableWrapper', () => {
  it('テーブル初期表示（ルートフォルダ）の API 呼び出しとローディング表示', async () => {
    // expected:
    //   1. 初回ロード時に search({ propertyId: 'ABC123', currentDirectory: '/' }) が呼ばれる
    //   2. 再度クリックすると閉じる
  });

  it('API エラー時にエラーメッセージを表示', async () => {
    // expected:
    //   1. Alert にErrorが表示される
  });

  it('テーブル内フォルダクリックで再検索＆表示更新', async () => {
    // expected:
    //  1. フォルダをクリックすると setCurrentDirectory と search({ propertyId: 'ABC123', currentDirectory: フォルダパス }) が呼ばれる
  });
  it('パンくずのフォルダクリックで再検索＆表示更新', async () => {
    // expected:
    //  1. パンくずをクリックすると setCurrentDirectory と search({ propertyId: 'ABC123', currentDirectory: フォルダパス }) が呼ばれる
  });
  it('API データを DocumentRow 形式に変換', async () => {
    // expected:
    //  1. API データを DocumentRow 形式に変換
  });
});
