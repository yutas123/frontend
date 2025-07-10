import { beforeEach, describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { PDFProvider } from '../hooks/usePDFContext';
import { PDFSidebar } from './SiderBar';

// モックの設定
vi.mock('../hooks/usePDFSidebar', () => ({
  usePDFSidebar: vi.fn(),
}));

vi.mock('../hooks/usePDF', () => ({
  usePDF: vi.fn(),
}));

vi.mock('../hooks/usePDFPage', () => ({
  usePDFPage: vi.fn(),
}));

vi.mock('../hooks/usePDFScale', () => ({
  usePDFScale: vi.fn(),
}));

vi.mock('../hooks/usePDFThumbnailViewer', () => ({
  usePDFThumbnailViewer: vi.fn(),
}));

describe('SiderBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('サイドバー開閉テスト', () => {
    test('サイドバーが開いている場合 - サイドバーが画面に表示される', async () => {
      // Mock設定: サイドバーが開いている状態
      const { usePDFSidebar } = await import('../hooks/usePDFSidebar');
      const { usePDF } = await import('../hooks/usePDF');
      const { usePDFPage } = await import('../hooks/usePDFPage');
      const { usePDFScale } = await import('../hooks/usePDFScale');
      const { usePDFThumbnailViewer } = await import('../hooks/usePDFThumbnailViewer');

      vi.mocked(usePDFSidebar).mockReturnValue({
        sidebarOpen: true,
        setSidebarOpen: vi.fn(),
        toggleSidebar: vi.fn(),
      });

      vi.mocked(usePDF).mockReturnValue({
        pdfDocument: { numPages: 5 } as any,
        pdfUrl: '',
        currentPage: 1,
        totalPages: 5,
        thumbnails: [],
        scale: 1.0,
        isLoading: false,
        error: null,
        containerWidth: 0,
        containerHeight: 0,
        loadPDF: vi.fn(),
        goToNextPage: vi.fn(),
        goToPreviousPage: vi.fn(),
        goToPage: vi.fn(),
        zoomIn: vi.fn(),
        zoomOut: vi.fn(),
        resetZoom: vi.fn(),
        setContainerSize: vi.fn(),
        canGoToNextPage: true,
        canGoToPreviousPage: false,
      });

      vi.mocked(usePDFPage).mockReturnValue({
        currentPage: 1,
        totalPages: 5,
        goto: vi.fn(),
        next: vi.fn(),
        prev: vi.fn(),
        canNext: true,
        canPrev: false,
      });

      vi.mocked(usePDFScale).mockReturnValue({
        scale: 1.0,
        setScale: vi.fn(),
        zoomIn: vi.fn(),
        zoomOut: vi.fn(),
        resetZoom: vi.fn(),
        wheelHandler: vi.fn(),
        cssVariables: {},
      });

      vi.mocked(usePDFThumbnailViewer).mockReturnValue({
        thumbnails: [],
        loading: false,
        error: null,
        totalGenerated: 0,
        refreshThumbnails: vi.fn(),
      });

      // レンダリング
      render(
        <PDFProvider>
          <PDFSidebar />
        </PDFProvider>
      );

      // アサーション: Drawer が表示されることを確認
      const drawer = document.querySelector('.MuiDrawer-root');
      expect(drawer).toBeTruthy();
    });

    test('サイドバーが閉じている場合 - サイドバーが画面から非表示になる', async () => {
      // Mock設定: サイドバーが閉じている状態
      const { usePDFSidebar } = await import('../hooks/usePDFSidebar');
      const { usePDF } = await import('../hooks/usePDF');
      const { usePDFPage } = await import('../hooks/usePDFPage');
      const { usePDFScale } = await import('../hooks/usePDFScale');
      const { usePDFThumbnailViewer } = await import('../hooks/usePDFThumbnailViewer');

      vi.mocked(usePDFSidebar).mockReturnValue({
        sidebarOpen: false,
        setSidebarOpen: vi.fn(),
        toggleSidebar: vi.fn(),
      });

      vi.mocked(usePDF).mockReturnValue({
        pdfDocument: { numPages: 5 } as any,
        pdfUrl: '',
        currentPage: 1,
        totalPages: 5,
        thumbnails: [],
        scale: 1.0,
        isLoading: false,
        error: null,
        containerWidth: 0,
        containerHeight: 0,
        loadPDF: vi.fn(),
        goToNextPage: vi.fn(),
        goToPreviousPage: vi.fn(),
        goToPage: vi.fn(),
        zoomIn: vi.fn(),
        zoomOut: vi.fn(),
        resetZoom: vi.fn(),
        setContainerSize: vi.fn(),
        canGoToNextPage: true,
        canGoToPreviousPage: false,
      });

      vi.mocked(usePDFPage).mockReturnValue({
        currentPage: 1,
        totalPages: 5,
        goto: vi.fn(),
        next: vi.fn(),
        prev: vi.fn(),
        canNext: true,
        canPrev: false,
      });

      vi.mocked(usePDFScale).mockReturnValue({
        scale: 1.0,
        setScale: vi.fn(),
        zoomIn: vi.fn(),
        zoomOut: vi.fn(),
        resetZoom: vi.fn(),
        wheelHandler: vi.fn(),
        cssVariables: {},
      });

      vi.mocked(usePDFThumbnailViewer).mockReturnValue({
        thumbnails: [],
        loading: false,
        error: null,
        totalGenerated: 0,
        refreshThumbnails: vi.fn(),
      });

      // レンダリング
      render(
        <PDFProvider>
          <PDFSidebar />
        </PDFProvider>
      );

      // アサーション: Drawer が非表示になることを確認
      const drawerPaper = document.querySelector('.MuiDrawer-paper');
      expect(drawerPaper).not.toBeNull();
      const style = window.getComputedStyle(drawerPaper!);
      expect(style.visibility).toBe('hidden');
    });
  });
});
