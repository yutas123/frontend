import { describe, it } from 'vitest';

describe('useDocumentUploadDialog', () => {
  it('addFiles()の呼び出し', async () => {
    // test_method:
    // 1. addFiles()を呼び出し
    // 2. 引数にFileWithPath型の値をn個与える
    // expected:
    // 1. filesに引数で受け取った値が追加されること
  });

  it('バリデーションチェック', async () => {
    // test_method:
    // 1. addFiles()を呼び出し
    // 2. 引数にFileWithPath型の許可しない拡張子のファイルをn個与える
    // expected:
    // 1. アラートが表示されること
  });

  it('handleOnChange()の呼び出し', async () => {
    // test_method:
    // 1. handleOnChange()を呼び出し
    // 2. 引数に???を与える
    // expected:
    // 1. addFiles()が正しく呼び出され、filesに値が追加されること
  });

  it('handleRemoveFile()の呼び出し', async () => {
    // test_method:
    // 1. handleRemoveFile()を呼び出し
    // 2. 引数に数値nを与える
    // expected:
    // 1. filesからn番目の値が削除されること
  });

  it('uploadFiles()の呼び出し', async () => {
    // test_method:
    // 1. uploadFiles()を呼び出し
    // 2. 引数にモックで値を与える
    // expected:
    // 1. /api/v1/qs/publishUploadUrl が呼び出されること
    // 2. レスポンスのuploadUrlにファイルのアップロードが行われること
  });
});
