import type { ReactNode } from 'react';
import { act } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, renderHook } from 'vitest-browser-react';
import { RegistrationCompleteProvider, useRegistrationComplete } from './useRegistrationComplete';

// RegistrationCompleteDialogコンポーネントのモック
vi.mock('../components/RegistrationComplete/Dialog', () => ({
  RegistrationCompleteDialog: ({
    open,
    onClose,
    propertyId,
  }: {
    open: boolean;
    onClose: () => void;
    propertyId: string;
  }) => (
    <div data-testid='registration-complete-dialog' data-open={open} data-property-id={propertyId} onClick={onClose}>
      Mock Registration Complete Dialog
    </div>
  ),
}));

describe('useRegistrationComplete', () => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <RegistrationCompleteProvider>{children}</RegistrationCompleteProvider>
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should throw error when used outside of provider', () => {
    expect(() => {
      renderHook(() => useRegistrationComplete());
    }).toThrow('useRegistrationComplete must be used within a RegistrationCompleteProvider');
  });

  it('should provide openDialog and closeDialog functions', () => {
    const { result } = renderHook(() => useRegistrationComplete(), { wrapper });

    expect(result.current.openDialog).toBeDefined();
    expect(result.current.closeDialog).toBeDefined();
    expect(typeof result.current.openDialog).toBe('function');
    expect(typeof result.current.closeDialog).toBe('function');
  });

  it('should open dialog with propertyId when openDialog is called', () => {
    const TestComponent = () => {
      const { openDialog } = useRegistrationComplete();
      return (
        <button onClick={() => openDialog('test-property-id')} data-testid='open-button'>
          Open
        </button>
      );
    };

    const { container } = render(
      <RegistrationCompleteProvider>
        <TestComponent />
      </RegistrationCompleteProvider>
    );

    const dialog = container.querySelector('[data-testid="registration-complete-dialog"]') as HTMLElement;

    // 初期状態では閉じている
    expect(dialog.getAttribute('data-open')).toBe('false');
    expect(dialog.getAttribute('data-property-id')).toBe('');

    // 開くボタンをクリック
    const openButton = container.querySelector('[data-testid="open-button"]') as HTMLElement;
    act(() => {
      openButton.click();
    });

    // ダイアログが開き、propertyIdが設定される
    expect(dialog.getAttribute('data-open')).toBe('true');
    expect(dialog.getAttribute('data-property-id')).toBe('test-property-id');
  });

  it('should close dialog when closeDialog is called', () => {
    const TestComponent = () => {
      const { openDialog, closeDialog } = useRegistrationComplete();
      return (
        <div>
          <button onClick={() => openDialog('test-property-id')} data-testid='open-button'>
            Open
          </button>
          <button onClick={closeDialog} data-testid='close-button'>
            Close
          </button>
        </div>
      );
    };

    const { container } = render(
      <RegistrationCompleteProvider>
        <TestComponent />
      </RegistrationCompleteProvider>
    );

    const dialog = container.querySelector('[data-testid="registration-complete-dialog"]') as HTMLElement;

    // まず開く
    const openButton = container.querySelector('[data-testid="open-button"]') as HTMLElement;
    act(() => {
      openButton.click();
    });
    expect(dialog.getAttribute('data-open')).toBe('true');

    // 次に閉じる
    const closeButton = container.querySelector('[data-testid="close-button"]') as HTMLElement;
    act(() => {
      closeButton.click();
    });
    expect(dialog.getAttribute('data-open')).toBe('false');
  });

  it('should close dialog when onClose is called from dialog component', () => {
    const TestComponent = () => {
      const { openDialog } = useRegistrationComplete();
      return (
        <button onClick={() => openDialog('test-property-id')} data-testid='open-button'>
          Open
        </button>
      );
    };

    const { container } = render(
      <RegistrationCompleteProvider>
        <TestComponent />
      </RegistrationCompleteProvider>
    );

    // ダイアログを開く
    const openButton = container.querySelector('[data-testid="open-button"]') as HTMLElement;
    act(() => {
      openButton.click();
    });

    const dialog = container.querySelector('[data-testid="registration-complete-dialog"]') as HTMLElement;
    expect(dialog.getAttribute('data-open')).toBe('true');

    // ダイアログ自体をクリック（onCloseをトリガー）
    act(() => {
      dialog.click();
    });
    expect(dialog.getAttribute('data-open')).toBe('false');
  });

  it('should handle multiple openDialog calls with different propertyIds', () => {
    const TestComponent = () => {
      const { openDialog } = useRegistrationComplete();
      return (
        <div>
          <button onClick={() => openDialog('property-1')} data-testid='open-button-1'>
            Open 1
          </button>
          <button onClick={() => openDialog('property-2')} data-testid='open-button-2'>
            Open 2
          </button>
        </div>
      );
    };

    const { container } = render(
      <RegistrationCompleteProvider>
        <TestComponent />
      </RegistrationCompleteProvider>
    );

    const dialog = container.querySelector('[data-testid="registration-complete-dialog"]') as HTMLElement;

    // 最初のpropertyIdで開く
    const openButton1 = container.querySelector('[data-testid="open-button-1"]') as HTMLElement;
    act(() => {
      openButton1.click();
    });
    expect(dialog.getAttribute('data-property-id')).toBe('property-1');

    // 別のpropertyIdで開く
    const openButton2 = container.querySelector('[data-testid="open-button-2"]') as HTMLElement;
    act(() => {
      openButton2.click();
    });
    expect(dialog.getAttribute('data-property-id')).toBe('property-2');
    expect(dialog.getAttribute('data-open')).toBe('true');
  });

  it('should render RegistrationCompleteDialog component within provider', () => {
    const TestComponent = () => {
      const { openDialog } = useRegistrationComplete();
      return (
        <button onClick={() => openDialog('test-property-id')} data-testid='open-button'>
          Open
        </button>
      );
    };

    const { container } = render(
      <RegistrationCompleteProvider>
        <TestComponent />
      </RegistrationCompleteProvider>
    );

    // プロバイダー内でRegistrationCompleteDialogがレンダリングされる
    expect(container.querySelector('[data-testid="registration-complete-dialog"]')).toBeInTheDocument();
  });

  it('should handle empty propertyId correctly', () => {
    const TestComponent = () => {
      const { openDialog } = useRegistrationComplete();
      return (
        <button onClick={() => openDialog('')} data-testid='open-button'>
          Open
        </button>
      );
    };

    const { container } = render(
      <RegistrationCompleteProvider>
        <TestComponent />
      </RegistrationCompleteProvider>
    );

    const dialog = container.querySelector('[data-testid="registration-complete-dialog"]') as HTMLElement;

    // 空のpropertyIdで開く
    const openButton = container.querySelector('[data-testid="open-button"]') as HTMLElement;
    act(() => {
      openButton.click();
    });

    expect(dialog.getAttribute('data-open')).toBe('true');
    expect(dialog.getAttribute('data-property-id')).toBe('');
  });
});
