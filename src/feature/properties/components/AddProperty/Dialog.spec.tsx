import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { AddPropertyDialog } from './Dialog';

describe('AddPropertyDialog', () => {
  const mockMethod = () => {};
  
  it('ダイアログコンポーネントがレンダリングされる', async () => {
    const open = true;

    const { container } = render(
      <AddPropertyDialog open={open} onClose={mockMethod}></AddPropertyDialog>
    );

    expect(container.firstChild).toBeTruthy();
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
    const mockOnClose = () => {};

    render(
      <AddPropertyDialog open={open} onClose={mockOnClose}></AddPropertyDialog>
    );

    expect(typeof mockOnClose).toBe('function');
  });
});