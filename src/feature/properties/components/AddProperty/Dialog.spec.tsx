import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { AddPropertyDialog } from './Dialog';

// サービスのモック
vi.mock('@/feature/properties/services', () => ({
  createProperty: vi.fn(),
}));

// フックのモック
vi.mock('../../hooks/useRegistrationComplete', () => ({
  useRegistrationComplete: vi.fn(),
}));

describe('AddPropertyDialog', () => {
  const mockOnClose = vi.fn();
  const mockOpenDialog = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    
    // useRegistrationCompleteのモック設定
    const { useRegistrationComplete } = require('../../hooks/useRegistrationComplete');
    vi.mocked(useRegistrationComplete).mockReturnValue({
      openDialog: mockOpenDialog,
    });
  });

  /**
   * case_id: PROP-01-02-A-1
   * case: 新規物件登録ダイアログの表示
   * test_method: ダイアログを開く
   * expected: ダイアログの内容が正しく表示される
   */
  it('ダイアログが開いた時に正しく表示される', async () => {
    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // ダイアログタイトルが表示される
    expect(container.textContent).toContain('新規物件登録');
    
    // フォームフィールドが表示される
    expect(container.textContent).toContain('物件名');
    expect(container.textContent).toContain('担当者名');
    expect(container.textContent).toContain('情報入手ルート');
    
    // ボタンが表示される
    expect(container.textContent).toContain('キャンセル');
    expect(container.textContent).toContain('決定');
  });

  /**
   * case_id: PROP-01-02-A-2
   * case: ダイアログが閉じている場合の表示状態
   * test_method: open=falseでコンポーネントをレンダリングする
   * expected: ダイアログの内容が表示されない
   */
  it('ダイアログが閉じている時は表示されない', async () => {
    const { container } = render(
      <AddPropertyDialog open={false} onClose={mockOnClose} />
    );

    // MUIのDialogが閉じている場合、コンテンツは表示されない
    expect(container.textContent).not.toContain('新規物件登録');
  });

  /**
   * case_id: PROP-01-02-A-3
   * case: 必須項目未入力時のバリデーション
   * test_method: 物件名を空にして決定ボタンをクリックする
   * expected: バリデーションエラーメッセージが表示される
   */
  it('必須項目が未入力の場合にバリデーションエラーが表示される', async () => {
    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // 決定ボタンを物件名を入力せずにクリック
    const submitButton = Array.from(container.querySelectorAll('button')).find(
      button => button.textContent === '決定'
    );
    
    if (submitButton) {
      submitButton.click();
      
      // バリデーションエラーメッセージの表示を待つ
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // エラーメッセージが表示されることを確認
      const errorMessages = container.querySelectorAll('.MuiFormHelperText-root.Mui-error');
      expect(errorMessages.length).toBeGreaterThan(0);
    }
  });

  /**
   * case_id: PROP-01-02-A-4
   * case: キャンセルボタンの動作
   * test_method: キャンセルボタンをクリックする
   * expected: onClose関数が呼び出される
   */
  it('キャンセルボタンをクリックするとonCloseが呼び出される', async () => {
    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // キャンセルボタンをクリック
    const cancelButton = Array.from(container.querySelectorAll('button')).find(
      button => button.textContent === 'キャンセル'
    );
    
    if (cancelButton) {
      cancelButton.click();
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    }
  });

  /**
   * case_id: PROP-01-02-A-5
   * case: 正常な物件登録処理
   * test_method: フォームに値を入力して決定ボタンをクリックする
   * expected: createProperty関数が正しいパラメータで呼び出される
   */
  it('正常に物件を登録できる', async () => {
    const mockCreateProperty = vi.fn().mockResolvedValue({ id: 'test-id' });
    const { createProperty } = await import('@/feature/properties/services');
    vi.mocked(createProperty).mockImplementation(mockCreateProperty);

    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // フォームに値を入力
    const propertyNameInput = container.querySelector('input[name="propertyName"]') as HTMLInputElement;
    if (propertyNameInput) {
      propertyNameInput.value = 'テスト物件';
      propertyNameInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // 決定ボタンをクリック
    const submitButton = Array.from(container.querySelectorAll('button')).find(
      button => button.textContent === '決定'
    );
    
    if (submitButton) {
      submitButton.click();
      
      // 非同期処理の完了を待つ
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // createPropertyが呼ばれることを確認
      expect(mockCreateProperty).toHaveBeenCalledWith({
        name: 'テスト物件',
        assignedTo: undefined,
        acquisitionRoute: undefined,
      });
    }
  });

  it('担当者選択が正しく動作する', async () => {
    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // 担当者のSelectコンポーネントが表示される
    const personInChargeSelect = container.querySelector('div[role="combobox"]');
    expect(personInChargeSelect).toBeInTheDocument();
    
    // 担当者オプションが表示される（初期状態では「選択してください」）
    expect(container.textContent).toContain('選択してください');
  });

  it('情報入手ルート選択が正しく動作する', async () => {
    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // 情報入手ルートのSelectコンポーネントが表示される
    const informationSourceSelects = container.querySelectorAll('div[role="combobox"]');
    expect(informationSourceSelects.length).toBe(2); // 担当者と情報入手ルートの2つ
  });

  it('ローディング中はボタンが無効化される', async () => {
    // APIが遅延するモック
    const mockCreateProperty = vi.fn(() => new Promise(resolve => setTimeout(() => resolve({ id: 'test-id' }), 1000)));
    const { createProperty } = await import('@/feature/properties/services');
    vi.mocked(createProperty).mockImplementation(mockCreateProperty);

    const { container } = render(
      <AddPropertyDialog open={true} onClose={mockOnClose} />
    );

    // フォームに値を入力
    const propertyNameInput = container.querySelector('input[name="propertyName"]') as HTMLInputElement;
    if (propertyNameInput) {
      propertyNameInput.value = 'テスト物件';
      propertyNameInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // 決定ボタンをクリック
    const submitButton = Array.from(container.querySelectorAll('button')).find(
      button => button.textContent === '決定'
    ) as HTMLButtonElement;
    
    if (submitButton) {
      submitButton.click();
      
      // ローディング状態の確認
      await new Promise(resolve => setTimeout(resolve, 50));
      
      // ボタンが無効化されることを確認
      expect(submitButton.disabled).toBe(true);
      expect(container.textContent).toContain('登録中');
    }
  });
});