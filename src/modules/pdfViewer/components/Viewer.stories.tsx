import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Viewer as PDFViewer } from '@/modules/pdfViewer/components/Viewer';
import { PDFProvider } from '../hooks/usePDFContext';
import type { PDFViewerProps } from '../types/pdfViewer';

const meta: Meta<typeof PDFViewer> = {
  title: 'Modules/PDFViewer',
  component: PDFViewer,
} satisfies Meta<typeof PDFViewer>;

export default meta;

type Story = StoryObj<typeof meta>;

const PDFPage: Story['render'] = (args: PDFViewerProps) => {
  const pdfUrl = args.pdfUrl;
  return (
    <PDFProvider>
      <PDFViewer pdfUrl={pdfUrl} />
    </PDFProvider>
  );
};
export const Default: Story = {
  args: {
    pdfUrl: '/compressed.tracemonkey-pldi-08.pdf',
  },
  render: PDFPage,
};
