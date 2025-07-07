export interface PDFPageInfo {
  pageNumber: number;
  viewport: any;
  canvas: HTMLCanvasElement;
}
export interface PDFAppBarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  currentScale: number;
  onZoomChange: (value: string) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  searchText: string;
  onSearchChange: (text: string) => void;
}
export interface PDFSidebarProps {
  open: boolean;
  width: number;
  thumbnails: PDFPageInfo[];
  currentPage: number;
  totalPages: number;
  onPageClick: (page: number) => void;
}
export interface PDFViewerContainerProps {
  loading: boolean;
  error: string | null;
  renderProgress: number;
  pdfUrl: string | null;
  scale: number;
  currentPage: number;
  onDocumentLoadSuccess: (pdf: any) => void;
  onDocumentLoadError: (error: Error) => void;
  onDocumentLoadProgress: (progress: { loaded: number; total: number }) => void;
}
