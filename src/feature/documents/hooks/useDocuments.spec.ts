import { describe, it } from 'vitest';

describe('useDocuments hook', () => {
  it(' search実行成功', async () => {
    // expected:
    //   1. isLoading が true になる,SearchParamsがセットされる、errorがnullにセットする
    //   2. search実行
    //   3. errorがnull、documents にデータがセット, isLoading が false に戻る
  });
  it(' search実行エラー', async () => {
    // expected:
    //   1. isLoading が true になる,SearchParamsがセットされる、errorがnullにする
    //   2. search実行
    //   3. エラーがセットされる, isLoading が false に戻る
  });

  it('refetch 前回の searchParams で検索結果を更新する', async () => {
    // expected:
    //   1. 前回のsearchParamsを呼び出し、search実行
  });

  it('エラーをクリアする', () => {
    // expected:
    //  1. errorがnullにセットする
  });
});
