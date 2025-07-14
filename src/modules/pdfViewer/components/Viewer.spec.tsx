import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { PDFProvider } from '@/modules/pdfViewer/hooks/usePDFContext';
import { Viewer } from './Viewer';

describe('Viewer', () => {
  it('PDF ファイルを読み込んで、PDF ビューアーを表示することができる', async () => {
    const pdfUrl =
      process.env.NODE_ENV === 'development'
        ? '/compressed.tracemonkey-pldi-08.pdf'
        : `${process.env.NEXT_PUBLIC_APP_BASE_PATH}/compressed.tracemonkey-pldi-08.pdf`;

    const { container } = render(
      <PDFProvider>
        <Viewer pdfUrl={pdfUrl} />
      </PDFProvider>
    );

    expect(container.querySelector('canvas')).toBeInTheDocument();
  });

  // サイドバー開閉テスト（クリックでトグル）
  it('クリック操作でサイドバーを開閉できる', async () => {
    const pdfUrl =
      process.env.NODE_ENV === 'development'
        ? '/compressed.tracemonkey-pldi-08.pdf'
        : `${process.env.NEXT_PUBLIC_APP_BASE_PATH}/compressed.tracemonkey-pldi-08.pdf`;

    const { container } = render(
      <PDFProvider>
        <Viewer pdfUrl={pdfUrl} />
      </PDFProvider>
    );

    // 初期状態: Drawer が表示されている
    const drawer = container.querySelector('[data-id-spec="pdf-sidebar-drawer"] .MuiPaper-root') as HTMLElement;
    await expect.element(drawer).toBeInTheDocument();
    expect(window.getComputedStyle(drawer).visibility).not.toBe('hidden');

    // トグルボタンをクリックして閉じる
    const toggleButton = container.querySelector('[data-id-spec="toggle-sidebar-button"]') as HTMLElement;
    toggleButton.click();
    await new Promise((resolve) => setTimeout(resolve, 350));

    // 状態が切り替わるまでポーリング
    await expect.poll(() => window.getComputedStyle(drawer).visibility).toBe('hidden');
  });
});
