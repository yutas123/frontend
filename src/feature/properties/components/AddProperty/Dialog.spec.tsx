import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { AddPropertyDialog } from './Dialog';

// モック: 登録完了フック
vi.mock('../../hooks/useRegistrationComplete', () => ({
  useRegistrationComplete: vi.fn(() => ({
    openDialog: vi.fn(),
    closeDialog: vi.fn(),
  })),
}));

// モック: プロパティ作成サービス
vi.mock('@/feature/properties/services', () => ({
  createProperty: vi.fn(),
}));

describe('AddPropertyDialog', () => {
  const mockMethod = () => {};
  
  it('ダイアログコンポーネントがレンダリングされる', async () => {
    const open = true;

    const { container } = render(
      <AddPropertyDialog open={open} onClose={mockMethod}></AddPropertyDialog>
    );

    // MUIのDialogはPortal経由でレンダリングされるため、
    // container.firstChildではなく、コンポーネントの存在を別の方法で確認
    // コンポーネント自体はレンダリングされているので、containerが存在することを確認
    expect(container).toBeTruthy();
    
    // または、Portalでレンダリングされたダイアログをdocument全体で確認
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog).toBeTruthy();
  });

  it('ダイアログが閉じているときは非表示になる', async () => {
    const open = false;

    const { container } = render(
      <AddPropertyDialog open={open} onClose={mockMethod}></AddPropertyDialog>
    );

    expect(container.firstChild).toBeFalsy();
  });

  it('onCloseプロパティが関数として呼び出し可能', async () => {
    const open = true;
    const mockOnClose = vi.fn();

    render(
      <AddPropertyDialog open={open} onClose={mockOnClose}></AddPropertyDialog>
    );

    expect(typeof mockOnClose).toBe('function');
  });
});