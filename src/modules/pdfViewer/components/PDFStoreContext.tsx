'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';
import { pdfjs } from 'react-pdf';
import { createStore, type StoreApi, useStore } from 'zustand';
import type { PDFPageInfo } from '@/modules/pdfViewer/types/pdfViewer';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

interface PDFStoreState {
  sidebarOpen: boolean;
  searchText: string;

  searchMatchesCurrent: number;
  searchMatchesTotal: number;

  showAllRects: boolean;

  pdfUrl: string | null;
  loading: boolean;
  error: string | null;
  renderProgress: number;

  currentPage: number;
  totalPages: number;
  thumbnails: PDFPageInfo[];

  scale: number;
}

interface PDFStoreActions {
  setSidebarOpen: (open: boolean) => void;
  setSearchText: (text: string) => void;

  setSearchMatches: (current: number, total: number) => void;

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setRenderProgress: (progress: number) => void;

  setCurrentPage: (page: number) => void;
  setTotalPages: (pages: number) => void;
  setThumbnails: (thumbnails: PDFPageInfo[]) => void;

  setScale: (scale: number) => void;

  setPdfUrl: (url: string | null) => void;

  goToPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;

  loadPDF: (url: string) => Promise<void>;
  onDocumentLoadSuccess: (pdf: any) => void;
  onDocumentLoadError: (error: Error) => void;
  onDocumentLoadProgress: (progress: { loaded: number; total: number }) => void;
  generateThumbnails: (pdf: any) => Promise<void>;

  updateScaleCSS: (newScale: number, container: HTMLElement) => void;
  zoomIn: (container: HTMLElement) => void;
  zoomOut: (container: HTMLElement) => void;

  reset: () => void;

  toggleShowAllRects: () => void;
}

type PDFStore = PDFStoreState & PDFStoreActions;

const createPDFStore = () =>
  createStore<PDFStore>((set, get) => ({
    sidebarOpen: true,
    searchText: '',

    searchMatchesCurrent: 0,
    searchMatchesTotal: 0,

    showAllRects: false,

    pdfUrl: '/compressed.tracemonkey-pldi-09.pdf',
    loading: false,
    error: null,
    renderProgress: 100,

    currentPage: 1,
    totalPages: 0,
    thumbnails: [],

    scale: 1.0,

    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    setSearchText: (text) => set({ searchText: text }),

    setSearchMatches: (current, total) => set({ searchMatchesCurrent: current, searchMatchesTotal: total }),

    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
    setRenderProgress: (progress) => set({ renderProgress: progress }),

    setCurrentPage: (page) => set({ currentPage: page }),
    setTotalPages: (pages) => set({ totalPages: pages }),
    setThumbnails: (thumbnails) => set({ thumbnails }),

    setScale: (scale) => set({ scale }),

    setPdfUrl: (url) => set({ pdfUrl: url }),

    goToPage: (page) => {
      const { totalPages } = get();
      if (page >= 1 && page <= totalPages) {
        set({ currentPage: page });
      }
    },

    nextPage: () => {
      const { currentPage, totalPages } = get();
      if (currentPage < totalPages) {
        set({ currentPage: currentPage + 1 });
      }
    },

    prevPage: () => {
      const { currentPage } = get();
      if (currentPage > 1) {
        set({ currentPage: currentPage - 1 });
      }
    },

    loadPDF: async (url: string) => {
      try {
        set({ loading: true, error: null, renderProgress: 0 });
        console.log('PDFViewer: Loading PDF from', url);

        set({ pdfUrl: url });

        console.log('PDFViewer: PDF URL set, waiting for react-pdf to load');
      } catch (err) {
        console.error('PDF読み込みエラー:', err);
        set({
          error: 'PDFファイルの読み込みに失敗しました',
          loading: false,
        });
      }
    },

    onDocumentLoadSuccess: async (pdf: any) => {
      console.log('PDFViewer: PDF loaded successfully', {
        numPages: pdf.numPages,
      });

      set({
        totalPages: pdf.numPages,
        currentPage: 1,
        loading: false,
        error: null,
      });

      await get().generateThumbnails(pdf);

      console.log('PDFViewer: PDF setup completed');
    },

    onDocumentLoadError: (error: Error) => {
      console.error('PDF読み込みエラー:', error);
      set({
        error: 'PDFファイルの読み込みに失敗しました',
        loading: false,
      });
    },

    onDocumentLoadProgress: (progress: { loaded: number; total: number }) => {
      if (progress.total) {
        const progressPercent = (progress.loaded / progress.total) * 100;
        set({ renderProgress: progressPercent });
        console.log(`PDFViewer: Loading progress: ${progressPercent.toFixed(1)}%`);
      }
    },

    generateThumbnails: async (pdf: any) => {
      const thumbs: PDFPageInfo[] = [];
      const maxThumbnails = Math.min(pdf.numPages, 10);

      for (let i = 1; i <= maxThumbnails; i++) {
        try {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 0.2 });

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d')!;
          canvas.height = viewport.height;
          canvas.width = viewport.width;

          await page.render({
            canvasContext: context,
            viewport: viewport,
          }).promise;

          thumbs.push({
            pageNumber: i,
            viewport,
            canvas,
          });
        } catch (err) {
          console.error(`サムネイル生成エラー (ページ ${i}):`, err);
        }
      }

      set({ thumbnails: thumbs });
    },

    updateScaleCSS: (newScale: number, container: HTMLElement) => {
      const scaleValue = Math.max(newScale, 0.1);
      console.log('PDFViewer: Setting CSS scale to', scaleValue);
      container.style.setProperty('--pdf-scale', scaleValue.toString());
      set({ scale: scaleValue });
    },

    zoomIn: (container: HTMLElement) => {
      const { scale, updateScaleCSS } = get();
      const newScale = Math.min(scale * 1.25, 5.0);
      updateScaleCSS(newScale, container);
    },

    zoomOut: (container: HTMLElement) => {
      const { scale, updateScaleCSS } = get();
      const newScale = Math.max(scale * 0.8, 0.1);
      updateScaleCSS(newScale, container);
    },

    reset: () => {
      set({
        sidebarOpen: true,
        searchText: '',
        searchMatchesCurrent: 0,
        searchMatchesTotal: 0,
        showAllRects: false,
        pdfUrl: null,
        loading: true,
        error: null,
        renderProgress: 0,
        currentPage: 1,
        totalPages: 0,
        thumbnails: [],
        scale: 1.0,
      });
    },

    toggleShowAllRects: () => set((state) => ({ showAllRects: !state.showAllRects })),
  }));

type PDFStoreContextType = StoreApi<PDFStore> | null;

const PDFStoreContext = createContext<PDFStoreContextType>(null);

export const PDFStoreProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<StoreApi<PDFStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createPDFStore();
  }

  return <PDFStoreContext.Provider value={storeRef.current}>{children}</PDFStoreContext.Provider>;
};

export const usePDFStore = <T,>(selector: (state: PDFStore) => T): T => {
  const store = useContext(PDFStoreContext);
  if (!store) {
    throw new Error('usePDFStore must be used within PDFStoreProvider');
  }
  return useStore(store, selector);
};

export const usePDFStoreApi = () => {
  const store = useContext(PDFStoreContext);
  if (!store) {
    throw new Error('usePDFStoreApi must be used within PDFStoreProvider');
  }
  return store;
};
