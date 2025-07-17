import { Alert, CircularProgress, Table as MuiTable, Typography } from '@mui/material';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Box } from '@mui/system';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import ReferenceButton from '@/shared/ui/ReferenceButton';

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
        <Alert severity='error'>{error}</Alert>
      </TableContainer>
    );
  }

  // データが存在しない場合
  if (!summary) {
    return (
      <TableContainer sx={{ p: 2 }}>
        <Alert severity='info'>物件データが見つかりません</Alert>
      </TableContainer>
    );
  }

  // テーブルデータの構造化
  const tableData = [
    {
      label: '建物住所',
      value: summary.buildingAddress,
      source: summary.buildingAddressDocumentId,
      updatedAt: summary.buildingAddressUpdatedAt,
      updatedBy: summary.buildingAddressUpdatedBy,
    },
    {
      label: '竣工年',
      value: summary.constructionYear ? new Date(summary.constructionYear).getFullYear().toString() : '-',
      source: summary.constructionYearDocumentId,
      updatedAt: summary.constructionYearUpdatedAt,
      updatedBy: summary.constructionYearUpdatedBy,
    },
    {
      label: '建築主',
      value: summary.designer,
      source: summary.designerDocumentId,
      updatedAt: summary.designerUpdatedAt,
      updatedBy: summary.designerUpdatedBy,
    },
    {
      label: '用途地域',
      value: summary.zoning,
      source: summary.zoningDocumentId,
      updatedAt: summary.zoningUpdatedAt,
      updatedBy: summary.zoningUpdatedBy,
    },
    {
      label: '防火地域',
      value: summary.fireProtectionZone,
      source: summary.fireProtectionZoneDocumentId,
      updatedAt: summary.fireProtectionZoneUpdatedAt,
      updatedBy: summary.fireProtectionZoneUpdatedBy,
    },
    {
      label: 'その他地域',
      value: summary.otherZone,
      source: summary.otherZoneDocumentId,
      updatedAt: summary.otherZoneUpdatedAt,
      updatedBy: summary.otherZoneUpdatedBy,
    },
    {
      label: '主用途',
      value: summary.mainUsage,
      source: summary.mainUsageDocumentId,
      updatedAt: summary.mainUsageUpdatedAt,
      updatedBy: summary.mainUsageUpdatedBy,
    },
    {
      label: '敷地面積',
      value: summary.siteArea ? `${summary.siteArea}㎡` : '-',
      source: summary.siteAreaDocumentId,
      updatedAt: summary.siteAreaUpdatedAt,
      updatedBy: summary.siteAreaUpdatedBy,
    },
    {
      label: '建築面積',
      value: summary.buildingArea ? `${summary.buildingArea}㎡` : '-',
      source: summary.buildingAreaDocumentId,
      updatedAt: summary.buildingAreaUpdatedAt,
      updatedBy: summary.buildingAreaUpdatedBy,
    },
    { label: '取得経路', value: summary.acquisitionRoute },
    {
      label: '評価開始日',
      value: summary.evaluationStart ? new Date(summary.evaluationStart).toLocaleDateString('ja-JP') : '-',
    },
    {
      label: '取引期限',
      value: summary.dealDeadline ? new Date(summary.dealDeadline).toLocaleDateString('ja-JP') : '-',
    },
    { label: '購入日', value: summary.purchaseDate ? new Date(summary.purchaseDate).toLocaleDateString('ja-JP') : '-' },
  ];

  return (
    <TableContainer>
      {tableData.length === 0 ? (
        <Typography>書類をアップロードして書類解析を始めましょう！</Typography>
      ) : (
        <MuiTable>
          <TableHead>
            <TableRow>
              <TableCell>項目</TableCell>
              <TableCell>内容</TableCell>
              <TableCell>参照元</TableCell>
              <TableCell>最終更新日時</TableCell>
              <TableCell>更新者</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableData.map((row, index) => (
              <TableRow key={index}>
                <TableCell variant='head' sx={{ fontWeight: 'bold' }}>
                  {row.label}
                </TableCell>
                <TableCell>{row.value ?? 'ー'}</TableCell>
                <TableCell sx={{ width: 322, padding: '14px 10px' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '4px',
                      width: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: 216,
                      }}
                    >
                      {row.source ?? 'ー'}
                    </Box>
                    {/* TODO：書類詳細画面へ遷移 */}
                    <ReferenceButton>参照箇所</ReferenceButton>
                  </Box>
                </TableCell>
                <TableCell>{row.updatedAt ?? 'ー'}</TableCell>
                <TableCell>{row.updatedBy ?? 'ー'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </MuiTable>
      )}
    </TableContainer>
  );
};
