import Box from '@mui/material/Box';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { SelectionProvider } from '../hooks/useSelection';
import { DataGridTable } from './DataGridTable';
import { DocumentBreadcrumbs } from './DocumentBreadcrumbs';

interface DocumentRow {
  id: string;
  type: 'file' | 'folder';
  name: string;
  filePath: string;
  updatedAt: string;
  createdAt: string;
  updatedBy: { id: string; name: string };
}

// TODO: folderootpath確認
const folderRootPath = '/uploads/documents';
const routeBase = 'propertys/documents';

const allDocuments: DocumentRow[] = [
  {
    id: '101',
    type: 'file',
    name: '契約書_2024年度.pdf',
    filePath: '/uploads/documents/契約書_2024年度.pdf',
    updatedAt: '2024-01-15T10:30:00.000Z',
    createdAt: '2024-01-01T09:00:00.000Z',
    updatedBy: { id: 'user123', name: '田中太郎' },
  },
  {
    id: '102',
    type: 'file',
    name: '目録一覧_2024.xlsx',
    filePath: '/uploads/documents/目録一覧_2024.xlsx',
    updatedAt: '2024-03-10T17:20:00.000Z',
    createdAt: '2024-03-10T15:00:00.000Z',
    updatedBy: { id: 'user321', name: '高橋美咲' },
  },
  {
    id: '201',
    type: 'folder',
    name: '契約関連',
    filePath: '/uploads/documents/契約関連',
    updatedAt: '2024-03-01T08:45:00.000Z',
    createdAt: '2024-02-25T13:00:00.000Z',
    updatedBy: { id: 'user789', name: '山田一郎' },
  },
  {
    id: '202',
    type: 'folder',
    name: '2024年度書類',
    filePath: '/uploads/documents/2024年度書類',
    updatedAt: '2024-02-10T14:20:00.000Z',
    createdAt: '2024-01-05T11:15:00.000Z',
    updatedBy: { id: 'user456', name: '佐藤花子' },
  },
  {
    id: '301',
    type: 'file',
    name: '契約詳細.pdf',
    filePath: '/uploads/documents/契約関連/契約詳細.pdf',
    updatedAt: '2024-03-12T09:15:00.000Z',
    createdAt: '2024-03-11T08:00:00.000Z',
    updatedBy: { id: 'user123', name: '田中太郎' },
  },
];

export default function TableWrapper() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const propertyId = searchParams.get('propertyId') || '';
  const folderParam = searchParams.get('folder');
  const folderPath = decodeURIComponent(folderParam || folderRootPath);

  const visibleItems = useMemo(() => {
    return allDocuments.filter((item) => {
      const parent = item.filePath.substring(0, item.filePath.lastIndexOf('/'));
      return parent === folderPath;
    });
  }, [folderPath]);

  // TODO: propertyId not found 処理
  useEffect(() => {
    if (!propertyId) {
      router.replace('/404');
    }
  }, [propertyId, router]);

  if (!propertyId) {
    return null;
  }
  return (
    <SelectionProvider>
      <Box component='section'>
        <DocumentBreadcrumbs propertyId={propertyId} folderRootPath={folderRootPath} routeBase={routeBase} />

        <DataGridTable data={visibleItems} propertyId={propertyId} />
      </Box>
    </SelectionProvider>
  );
}
