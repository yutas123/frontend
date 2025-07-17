import { Table as MuiTable, CircularProgress, Alert } from '@mui/material';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';

interface SummaryMockTableProps {
  propertyId: string;
}

/**
 * 物件詳細サマリーテーブル表示コンポーネント
 * 実際のAPIデータを使用してテーブルを表示する
 */
export const SummaryMockTable = ({ propertyId }: SummaryMockTableProps) => {
  const { summary, isLoading, error } = usePropertyDetails(propertyId);

  // ローディング状態
  if (isLoading) {
    return (
      <TableContainer sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </TableContainer>
    );
  }

  // エラー状態
  if (error) {
    return (
      <TableContainer sx={{ p: 2 }}>
        <Alert severity="error">{error}</Alert>
      </TableContainer>
    );
  }

  // データが存在しない場合
  if (!summary) {
    return (
      <TableContainer sx={{ p: 2 }}>
        <Alert severity="info">物件データが見つかりません</Alert>
      </TableContainer>
    );
  }

  // テーブルデータの構造化
  const tableData = [
    { label: '物件ID', value: summary.id },
    { label: '物件名', value: summary.name },
    { label: '建築住所', value: summary.buildingAddress },
    { label: '竣工年', value: summary.constructionYear ? new Date(summary.constructionYear).getFullYear().toString() : '-' },
    { label: '設計者', value: summary.designer },
    { label: '用途地域', value: summary.zoning },
    { label: '防火地域', value: summary.fireProtectionZone },
    { label: 'その他地域', value: summary.otherZone },
    { label: '主用途', value: summary.mainUsage },
    { label: '敷地面積', value: summary.siteArea ? `${summary.siteArea}㎡` : '-' },
    { label: '建築面積', value: summary.buildingArea ? `${summary.buildingArea}㎡` : '-' },
    { label: '所在地', value: summary.location || '-' },
    { label: 'ステータス', value: summary.status },
    { label: '情報入手ルート', value: summary.acquisitionRoute },
    { label: '評価開始日', value: summary.evaluationStart ? new Date(summary.evaluationStart).toLocaleDateString('ja-JP') : '-' },
    { label: '取引期限', value: summary.dealDeadline ? new Date(summary.dealDeadline).toLocaleDateString('ja-JP') : '-' },
    { label: '購入日', value: summary.purchaseDate ? new Date(summary.purchaseDate).toLocaleDateString('ja-JP') : '-' },
    { label: '作成日時', value: new Date(summary.createdAt).toLocaleDateString('ja-JP') },
    { label: '更新日時', value: summary.updatedAt ? new Date(summary.updatedAt).toLocaleDateString('ja-JP') : '-' },
  ];

  return (
    <TableContainer>
      <MuiTable>
        <TableHead>
          <TableRow>
            <TableCell>項目</TableCell>
            <TableCell>内容</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tableData.map((row, index) => (
            <TableRow key={index}>
              <TableCell variant="head" sx={{ fontWeight: 'bold' }}>
                {row.label}
              </TableCell>
              <TableCell>{row.value}</TableCell>
            </TableRow>
          ))}
          {summary.note && (
            <TableRow>
              <TableCell variant="head" sx={{ fontWeight: 'bold' }}>
                備考
              </TableCell>
              <TableCell>{summary.note}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};