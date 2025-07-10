'use client';

import { Breadcrumbs, Link as MuiLink } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { Table } from '@/feature/documents/components/Table';
import { SelectionProvider } from '@/feature/documents/store/useSelectionStore';

function createData(
  documentId: string,
  type: string,
  name: string,
  uploadDateTime: string,
  updateDateTime: string,
  updatedBy: string
) {
  return {
    documentId,
    type,
    name,
    uploadDateTime,
    updateDateTime,
    updatedBy,
  };
}

// ダミー
const allDocuments: Record<string, ReturnType<typeof createData>[]> = {
  root: [
    createData('101', 'folder', '01_CA', '2025/12/10 12:12', '2025/12/10 12:12', '田中ゆうき'),
    createData('102', 'folder', '02_LOI', '2025/12/10 12:12', '2025/12/10 12:12', '田中ゆうき'),
    createData('103', 'file', 'hogehogehoge.pdf', '2025/12/10 12:12', '2025/12/10 12:12', '田中ゆうき'),
  ],
  '101': [
    createData('201', 'file', 'nda.pdf', '2025/12/11 09:00', '2025/12/11 09:00', '佐藤あきら'),
    createData('202', 'file', 'contract_final.pdf', '2025/12/11 10:00', '2025/12/11 10:00', '佐藤あきら'),
  ],
};

export default function DocumentPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('propertyId') || '';
  const folderId = searchParams.get('folder') || 'root';

  // TODO: エラー処理
  if (!propertyId) return <div>情報なし</div>;

  // TODO: folderIDのname取得を変更
  const data = allDocuments[folderId] || [];
  const folderName =
    folderId === 'root' ? '' : allDocuments.root.find((item) => item.documentId === folderId)?.name || folderId;

  // TODO: テーブルにnested folder id 渡す
  // TODO: コンポーネント化
  return (
    <SelectionProvider>
      <Breadcrumbs aria-label='breadcrumb'>
        <MuiLink href={`/documents?propertyId=${propertyId}`}>書類一覧</MuiLink>
        {folderId !== 'root' && (
          <MuiLink href={`/documents?propertyId=${propertyId}&folder=${folderId}`}>{folderName}</MuiLink>
        )}
      </Breadcrumbs>
      <Table data={data} propertyId={propertyId} />
    </SelectionProvider>
  );
}
