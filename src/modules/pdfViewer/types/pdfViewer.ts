import type { PageViewport, PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';
import type { StoreApi } from 'zustand';

export interface PDFViewerProps {
  pdfUrl: string;
}

export interface PDFPageInfo {
  pageNumber: number;
  viewport: PageViewport;
  thumbnailDataUrl: string | null;
  isLoaded: boolean;
}

export enum RenderingState {
  INITIAL = 0,
  RUNNING = 1,
  PAUSED = 2,
  FINISHED = 3,
}

export const PRESET_SCALES = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0, 3.0, 4.0, 5.0];

export const RenderingStates = {
  INITIAL: 0,
  RUNNING: 1,
  PAUSED: 2,
  FINISHED: 3,
} as const;

export type RenderingStateType = (typeof RenderingStates)[keyof typeof RenderingStates];

export interface PageViewProps {
  pdfDocument: PDFDocumentProxy | null;
  pageNumber: number;
  visible?: boolean;
  useCSSScale?: boolean;
  scale?: number;
}

export interface ThumbnailItem {
  pageNumber: number;
  dataUrl: string | null;
  renderingState: RenderingStateType;
  width: number;
  height: number;
}

export interface ThumbnailOptions {
  width?: number;
  height?: number;
  scale?: number;
}

export interface UsePDFThumbnailViewerResult {
  thumbnails: ThumbnailItem[];
  loading: boolean;
  error: string | null;
  totalGenerated: number;
  refreshThumbnails: () => void;
}

export interface RenderContext {
  canvasContext: CanvasRenderingContext2D;
  viewport: PageViewport;
  intent?: 'display' | 'print';
  enableWebGL?: boolean;
  renderInteractiveForms?: boolean;
  transform?: number[];
  background?: string;
}

export interface PDFStore {
  pdfDocument: PDFDocumentProxy | null;
  pdfUrl: string | null;
  currentPage: number;
  totalPages: number;
  thumbnails: PDFPageInfo[];
  scale: number;
  isLoading: boolean;
  error: string | null;
  containerWidth: number;
  containerHeight: number;

  sidebarOpen: boolean;
  isShowBoundingBox: boolean;

  renderingState: RenderingState;
  renderingId: number;

  setPDFDocument: (document: PDFDocumentProxy | null) => void;
  setPDFUrl: (url: string | null) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (pages: number) => void;
  setThumbnails: (thumbnails: PDFPageInfo[]) => void;
  setScale: (scale: number) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setContainerSize: (width: number, height: number) => void;

  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;

  setIsShowBoundingBox: (isShow: boolean) => void;
  toggleShowBoundingBox: () => void;

  setRenderingState: (state: RenderingState) => void;
  setRenderingId: (id: number) => void;
}

export type PDFStoreContextType = StoreApi<PDFStore> | null;

export type LoadPdfDocumentFunction = (url: string) => Promise<PDFDocumentProxy>;
export type LoadPdfPageFunction = (pdfDocument: PDFDocumentProxy, pageNumber: number) => Promise<PDFPageProxy>;
export type RenderPageSafelyFunction = (page: PDFPageProxy, context: RenderContext) => Promise<void>;

export type ScaleChangeHandler = (scale: number) => void;

export type PageChangeHandler = (page: number) => void;
export type PageNavigationHandler = () => void;

export type SidebarToggleHandler = () => void;
export type SidebarOpenHandler = (open: boolean) => void;
