'use client';

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import ReferenceButton from '@/shared/ui/ReferenceButton';

export interface TenantDetails {
  item: string;
  content: string;
  reference: string;
  updatedAt: string;
}

export interface TenantDetailsModalProps {
  open: boolean;
  onClose: () => void;
  data?: TenantDetails[];
}

// Dummy data
export const tenantDetailsDummy: TenantDetails[] = [
  {
    item: 'テナント名',
    content: '大手町パークビルディング',
    reference: '構造計算書（構造概要書）.pdf',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
  {
    item: '本社所在地',
    content: '東京都千代田区大手町一丁目2番1号',
    reference: '改修工事リスト・修繕工事リストhogehogehoge.pdf',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
  {
    item: '代表者名',
    content: '小林太郎',
    reference: 'ー',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
  {
    item: '資本金',
    content: '10,000,000,000円',
    reference: '構造計算書（構造概要書）.pdf',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
  {
    item: '事業内容',
    content: 'hogehogeの販売',
    reference: '構造計算書（構造概要書）.pdf',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
  {
    item: '決算期',
    content: '3月',
    reference: '構造計算書（構造概要書）.pdf',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
  {
    item: '備考',
    content: '○○○○○○○○○○○○○○○○○○○○○',
    reference: '構造計算書（構造概要書）.pdf',
    updatedAt: '2025-12-12T12:12:00.000Z',
  },
];

export default function TenantDetailsModal({ open, onClose, data = tenantDetailsDummy }: TenantDetailsModalProps) {
  const router = useRouter();

  // TODO :参照箇所のurl設定
  const handleReferenceClick = (path: string) => {
    router.push(path);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth={false} fullWidth>
      <DialogTitle>テナント詳細</DialogTitle>
      <DialogContent>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>項目</TableCell>
              <TableCell>内容</TableCell>
              <TableCell>参照元</TableCell>
              <TableCell>更新日時</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.item} hover>
                <TableCell
                  sx={{
                    minWidth: 150,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.item}
                </TableCell>
                <TableCell
                  sx={{
                    minWidth: 426,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.content}
                </TableCell>
                <TableCell
                  sx={{
                    minWidth: 426,
                  }}
                >
                  {row.reference !== 'ー' ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
                      <Box
                        component='span'
                        sx={{
                          flex: 1,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {row.reference}
                      </Box>
                      <ReferenceButton onClick={() => handleReferenceClick(row.reference)}>参照箇所</ReferenceButton>
                    </Box>
                  ) : (
                    'ー'
                  )}
                </TableCell>
                <TableCell
                  sx={{
                    minWidth: 150,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {' '}
                  {row.updatedAt ? dayjs(row.updatedAt).format('YYYY/MM/DD HH:mm') : '—'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button onClick={onClose}>閉じる</Button>
      </DialogActions>
    </Dialog>
  );
}
