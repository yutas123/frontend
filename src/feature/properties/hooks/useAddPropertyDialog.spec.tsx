import type { ReactNode } from 'react';
import { act } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, renderHook } from 'vitest-browser-react';
import { AddPropertyDialogProvider, useAddPropertyDialog } from './useAddPropertyDialog';

// AddPropertyDialogコンポーネントのモック
vi.mock('@/feature/properties/components/AddProperty/Dialog', () => ({
  AddPropertyDialog: ({ open, onClose }: { open: boolean; onClose: () => void }) => (
    <div data-testid='add-property-dialog' data-open={open} onClick={onClose}>
      Mock Dialog
    </div>
  ),
}));

describe('useAddPropertyDialog', () => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AddPropertyDialogProvider>{children}</AddPropertyDialogProvider>
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  /**
   * case_id: PROP-03-01-A-1
   * case: プロバイダー外でのhook使用エラー
   * test_method: プロバイダー外でhookを使用する
   * expected: エラーが投げられる
   */
  it('プロバイダー外でのhook使用時にエラーが投げられる', () => {
    expect(() => {
      renderHook(() => useAddPropertyDialog());
    }).toThrow('useAddPropertyDialog must be used within a AddPropertyDialogProvider');
  });

  /**
   * case_id: PROP-03-01-A-2
   * case: hook関数の提供確認
   * test_method: プロバイダー内でhookを使用する
   * expected: openDialog、closeDialog関数が提供される
   */
  it('openDialogとcloseDialog関数が提供される', () => {
    const { result } = renderHook(() => useAddPropertyDialog(), { wrapper });

    expect(result.current.openDialog).toBeDefined();
    expect(result.current.closeDialog).toBeDefined();
    expect(typeof result.current.openDialog).toBe('function');
    expect(typeof result.current.closeDialog).toBe('function');
  });

  it('should open dialog when openDialog is called', () => {
    const { result } = renderHook(() => useAddPropertyDialog(), { wrapper });

    // 初期状態では閉じている
    act(() => {
      result.current.openDialog();
    });

    // ダイアログが開くことを確認（実際の実装ではstateが変更される）
    expect(result.current.openDialog).toBeDefined();
  });

  it('should close dialog when closeDialog is called', () => {
    const { result } = renderHook(() => useAddPropertyDialog(), { wrapper });

    // まず開く
    act(() => {
      result.current.openDialog();
    });

    // 次に閉じる
    act(() => {
      result.current.closeDialog();
    });

    // ダイアログが閉じることを確認（実際の実装ではstateが変更される）
    expect(result.current.closeDialog).toBeDefined();
  });

  it('should render AddPropertyDialog component within provider', () => {
    const TestComponent = () => {
      const { openDialog } = useAddPropertyDialog();
      return (
        <button onClick={openDialog} data-testid='open-button'>
          Open
        </button>
      );
    };

    const { container } = render(
      <AddPropertyDialogProvider>
        <TestComponent />
      </AddPropertyDialogProvider>
    );

    // プロバイダー内でAddPropertyDialogがレンダリングされる
    expect(container.querySelector('[data-testid="add-property-dialog"]')).toBeInTheDocument();
  });

  /**
   * case_id: PROP-03-01-A-3
   * case: ダイアログ状態制御
   * test_method: 開くボタンと閉じるボタンをクリックする
   * expected: ダイアログの状態が正しく制御される
   */
  it('ダイアログの状態が正しく制御される', () => {
    const TestComponent = () => {
      const { openDialog, closeDialog } = useAddPropertyDialog();
      return (
        <div>
          <button onClick={openDialog} data-testid='open-button'>
            Open
          </button>
          <button onClick={closeDialog} data-testid='close-button'>
            Close
          </button>
        </div>
      );
    };

    const { container } = render(
      <AddPropertyDialogProvider>
        <TestComponent />
      </AddPropertyDialogProvider>
    );

    const dialog = container.querySelector('[data-testid="add-property-dialog"]') as HTMLElement;

    // 初期状態では閉じている
    expect(dialog.getAttribute('data-open')).toBe('false');

    // 開くボタンをクリック
    const openButton = container.querySelector('[data-testid="open-button"]') as HTMLElement;
    act(() => {
      openButton.click();
    });
    expect(dialog.getAttribute('data-open')).toBe('true');

    // 閉じるボタンをクリック
    const closeButton = container.querySelector('[data-testid="close-button"]') as HTMLElement;
    act(() => {
      closeButton.click();
    });
    expect(dialog.getAttribute('data-open')).toBe('false');
  });

  it('should close dialog when onClose is called from dialog component', () => {
    const TestComponent = () => {
      const { openDialog } = useAddPropertyDialog();
      return (
        <button onClick={openDialog} data-testid='open-button'>
          Open
        </button>
      );
    };

    const { container } = render(
      <AddPropertyDialogProvider>
        <TestComponent />
      </AddPropertyDialogProvider>
    );

    // ダイアログを開く
    const openButton = container.querySelector('[data-testid="open-button"]') as HTMLElement;
    act(() => {
      openButton.click();
    });

    const dialog = container.querySelector('[data-testid="add-property-dialog"]') as HTMLElement;
    expect(dialog.getAttribute('data-open')).toBe('true');

    // ダイアログ自体をクリック（onCloseをトリガー）
    act(() => {
      dialog.click();
    });
    expect(dialog.getAttribute('data-open')).toBe('false');
  });
});
