import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import AddPropertyButton from './Button';

// モックの設定
vi.mock('@/feature/properties/hooks/useAddPropertyDialog', () => ({
  useAddPropertyDialog: vi.fn(),
}));

describe('AddPropertyButton', () => {
  /**
   * case_id: PROP-01-01-A-1
   * case: 物件登録ボタンの表示
   * test_method: コンポーネントをレンダリングする
   * expected: ボタンが正しく表示される
   */
  it('物件登録ボタンが正しく表示される', async () => {
    const mockOpenDialog = vi.fn();
    
    const { useAddPropertyDialog } = await import('@/feature/properties/hooks/useAddPropertyDialog');
    vi.mocked(useAddPropertyDialog).mockReturnValue({
      openDialog: mockOpenDialog,
    });

    const { container } = render(<AddPropertyButton />);
    
    // ボタンが表示されることを確認
    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();
    expect(button?.textContent).toBe('物件登録');
  });

  /**
   * case_id: PROP-01-01-A-2
   * case: 物件登録ボタンクリック動作
   * test_method: ボタンをクリックする
   * expected: openDialog関数が呼び出される
   */
  it('ボタンをクリックするとopenDialogが呼び出される', async () => {
    const mockOpenDialog = vi.fn();
    
    const { useAddPropertyDialog } = await import('@/feature/properties/hooks/useAddPropertyDialog');
    vi.mocked(useAddPropertyDialog).mockReturnValue({
      openDialog: mockOpenDialog,
    });

    const { container } = render(<AddPropertyButton />);
    
    // ボタンをクリック
    const button = container.querySelector('button') as HTMLButtonElement;
    button.click();
    
    // openDialogが呼ばれることを確認
    expect(mockOpenDialog).toHaveBeenCalledTimes(1);
  });
});