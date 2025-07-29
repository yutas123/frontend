import { createStore } from 'zustand';
import type { PDFStore } from '../types/pdfViewer';
import { RenderingState } from '../types/pdfViewer';

export const createPDFStore = () =>
  createStore<PDFStore>((set, get) => ({
    pdfDocument: null,
    pdfUrl: null,
    currentPage: 1,
    totalPages: 0,
    thumbnails: [],
    scale: 1.0,
    isLoading: false,
    error: null,
    containerWidth: 0,
    containerHeight: 0,

    sidebarOpen: true,
    isShowBoundingBox: true,

    renderingState: RenderingState.INITIAL,
    renderingId: 0,

    setPDFDocument: (document) => set({ pdfDocument: document }),
    setPDFUrl: (url) => set({ pdfUrl: url }),
    setCurrentPage: (page) => set({ currentPage: page }),
    setTotalPages: (pages) => set({ totalPages: pages }),
    setThumbnails: (thumbnails) => set({ thumbnails }),
    setScale: (scale) => set({ scale }),
    setIsLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),
    setContainerSize: (width, height) => set({ containerWidth: width, containerHeight: height }),

    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),

    setIsShowBoundingBox: (isShow) => set({ isShowBoundingBox: isShow }),
    toggleShowBoundingBox: () => set({ isShowBoundingBox: !get().isShowBoundingBox }),

    setRenderingState: (state) => set({ renderingState: state }),
    setRenderingId: (id) => set({ renderingId: id }),
  }));
