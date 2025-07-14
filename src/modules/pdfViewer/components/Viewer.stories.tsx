import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Viewer } from '@/modules/pdfViewer/components/Viewer';
import { PDFProvider } from '../hooks/usePDFContext';
import type { PDFViewerProps } from '../types/pdfViewer';

const meta: Meta<typeof Viewer> = {
  title: 'Modules/PDFViewer',
  component: Viewer,
} satisfies Meta<typeof Viewer>;

export default meta;

type Story = StoryObj<typeof meta>;

const PDFPage: Story['render'] = (args: PDFViewerProps) => {
  const pdfUrl = args.pdfUrl;
  return (
    <PDFProvider>
      <Viewer pdfUrl={pdfUrl} />
    </PDFProvider>
  );
};

const pdfUrl =
  process.env.NODE_ENV === 'development'
    ? '/compressed.tracemonkey-pldi-08.pdf'
    : `${process.env.NEXT_PUBLIC_APP_BASE_PATH}/compressed.tracemonkey-pldi-08.pdf`;

export const PDFViewer: Story = {
  args: {
    pdfUrl,
  },
  render: PDFPage,
};
