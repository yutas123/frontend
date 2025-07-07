import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useEffect, useRef } from 'react';
import {
  PDFAppBar,
  PDFSidebar,
  PDFStoreProvider,
  PDFViewer as PDFViewerComponent,
  usePDFStore,
} from '@/modules/pdfViewer/components';

const meta: Meta<typeof PDFViewerComponent> = {
  title: 'UI/PDFViewer',
  component: PDFViewerComponent,
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
    },
  },
  argTypes: {
    pdfUrl: {
      description: 'PDF文件URL',
      control: { type: 'text' as const },
      defaultValue: '/compressed.tracemonkey-pldi-09.pdf',
    },
    currentPage: {
      description: '当前页码',
      control: { type: 'number' as const },
      defaultValue: 1,
    },
    scale: {
      description: '缩放比例 (0.1-5.0)',
      control: {
        type: 'range' as const,
        min: 0.1,
        max: 5.0,
        step: 0.1,
      },
      defaultValue: 1.0,
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const ContextDemo = (props: any) => {
  const sidebarOpen = usePDFStore((state) => state.sidebarOpen);
  const setSidebarOpen = usePDFStore((state) => state.setSidebarOpen);
  const currentPage = usePDFStore((state) => state.currentPage);
  const setCurrentPage = usePDFStore((state) => state.setCurrentPage);
  const totalPages = usePDFStore((state) => state.totalPages);
  const goToPage = usePDFStore((state) => state.goToPage);
  const nextPage = usePDFStore((state) => state.nextPage);
  const prevPage = usePDFStore((state) => state.prevPage);
  const currentScale = usePDFStore((state) => state.scale);
  const setScale = usePDFStore((state) => state.setScale);
  const searchText = usePDFStore((state) => state.searchText);
  const setSearchText = usePDFStore((state) => state.setSearchText);
  const thumbnails = usePDFStore((state) => state.thumbnails);
  const setPdfUrl = usePDFStore((state) => state.setPdfUrl);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (props.currentPage !== undefined) setCurrentPage(props.currentPage);
  }, [props.currentPage, setCurrentPage]);

  useEffect(() => {
    if (props.scale !== undefined) setScale(props.scale);
  }, [props.scale, setScale]);

  useEffect(() => {
    if (props.pdfUrl !== undefined) setPdfUrl(props.pdfUrl);
  }, [props.pdfUrl, setPdfUrl]);

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <PDFAppBar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        onNextPage={nextPage}
        onPrevPage={prevPage}
        currentScale={currentScale}
        onZoomChange={(value) => {
          const numericValue = parseFloat(value);
          if (!Number.isNaN(numericValue) && numericValue > 0) {
            setScale(numericValue);
          }
        }}
        onZoomIn={() => setScale(Math.min(currentScale * 1.25, 5.0))}
        onZoomOut={() => setScale(Math.max(currentScale * 0.8, 0.1))}
        searchText={searchText}
        onSearchChange={setSearchText}
      />
      <Box sx={{ display: 'flex', flex: 1 }}>
        <PDFSidebar
          open={sidebarOpen}
          width={300}
          thumbnails={thumbnails}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageClick={goToPage}
        />
        <Box ref={containerRef} sx={{ flex: 1 }}>
          <PDFViewerComponent />
        </Box>
      </Box>
    </Box>
  );
};

export const PDFViewer: Story = {
  render: (args) => (
    <PDFStoreProvider>
      <ContextDemo {...args} />
    </PDFStoreProvider>
  ),
  args: {
    pdfUrl: '/compressed.tracemonkey-pldi-08.pdf',
    currentPage: 1,
    scale: 1.0,
  },
};
