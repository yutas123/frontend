import { Alert, CircularProgress } from '@mui/material';
import Box from '@mui/material/Box';
import { useEffect, useMemo } from 'react';
import { useDocuments } from '../hooks';
import { SelectionProvider } from '../hooks/useSelection';
import type { DocumentItemResponse, DocumentRow } from '../types/documents';
import { DataGridTable } from './DataGridTable';
import { DocumentBreadcrumbs } from './DocumentBreadcrumbs';

/**
 * API データを DocumentRow 形式に変換するヘルパー関数
 */
const convertApiDataToDocumentRow = (apiData: DocumentItemResponse[]): DocumentRow[] => {
  return apiData.map((item, index) => ({
    id: item.filePath || `item-${index}`, // filePathをIDとして使用、なければindex
    type: item.type as 'file' | 'folder',
    name: item.name || '',
    filePath: item.filePath || '',
    createdAt: item.createdAt || '',
    updatedAt: item.updatedAt || '',
    updatedById: item.updatedById || '',
    updatedByName: item.updatedByName || '',
  }));
};

interface TableWrapperProps {
  propertyId: string;
}

export default function TableWrapper({ propertyId }: TableWrapperProps) {
  // 物件IDを取得

  // Documents hook を使用（初期パラメータは渡さない）
  const { documents, search, isLoading, error, currentDirectory, setCurrentDirectory } = useDocuments();

  // 初回ロード
  useEffect(() => {
    search({ propertyId, currentDirectory: '' });
  }, [propertyId, search]);

  // 2️ フォルダクリック時ハンドラ
  const handleFolderClick = (path: string) => {
    setCurrentDirectory(path);
    search({ propertyId, currentDirectory: path });
  };

  // API データを DocumentRow 形式に変換
  const convertedDocuments = useMemo(() => {
    return convertApiDataToDocumentRow(documents);
  }, [documents]);

  // ローディング状態
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // エラー状態
  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert severity='error'>{error}</Alert>
      </Box>
    );
  }

  return (
    <SelectionProvider>
      <Box component='section' sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <DocumentBreadcrumbs currentDirectory={currentDirectory} onCrumbClick={handleFolderClick} />

        <Box sx={{ flex: 1, mt: 2 }}>
          <DataGridTable data={convertedDocuments} onFolderClick={handleFolderClick} />
        </Box>
      </Box>
    </SelectionProvider>
  );
}
