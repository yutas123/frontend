'use client';

import { 
  Box, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  Chip,
  TextField,
  IconButton,
  Button
} from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import FilterListIcon from '@mui/icons-material/FilterList';

// LV09: 高度なフィルタリング - フィルタードロワーと複雑な条件処理
import type { Property } from '@/feature/property/types/property';
import { mockProperties } from '@/feature/property/data/mockData';
import { Pagination } from '@/shared/ui/Pagination';
import { usePropertyFilter } from '@/feature/property/hooks/usePropertyFilter';
import { FilterDrawer } from '@/feature/property/components/FilterDrawer';

// 日付フォーマット関数
const formatDate = (dateString: string): string => {
  if (!dateString || dateString === '-') return '-';
  return dateString;
};

// ステータス表示用のフォーマット関数
const formatStatus = (status: Property['status']): React.ReactNode => {
  const statusMap: Record<
    Property['status'], 
    { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }
  > = {
    pending: { label: '保有中', color: 'info' },
    reviewing: { label: '検討中', color: 'warning' },
    approved: { label: '承認済', color: 'success' },
    rejected: { label: '却下', color: 'error' },
    sold: { label: '売却済', color: 'success' },
  };

  const statusInfo = statusMap[status];
  return (
    <Chip 
      label={statusInfo.label} 
      color={statusInfo.color} 
      size="small" 
      variant="outlined" 
    />
  );
};

export default function PropertysPage() {
  // LV09: 全機能統合 - 検索、ソート、ページネーション、高度フィルタリング
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<keyof Property>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // 高度フィルタリング用のカスタムフック
  const { filter, isDrawerOpen, openDrawer, closeDrawer, applyFilter, clearFilter } = usePropertyFilter();

  // 検索フィルタリング処理
  const searchFilteredProperties = mockProperties.filter((property) => {
    return (
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.personInCharge.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // 高度フィルタリング処理
  const advancedFilteredProperties = searchFilteredProperties.filter((property) => {
    // 主要用途でフィルタ
    const matchesPrimaryUse = !filter.primaryUses?.length || filter.primaryUses.includes(property.primaryUse);
    
    // 情報入手ルートでフィルタ  
    const matchesInfoSource = !filter.informationSources?.length || filter.informationSources.includes(property.informationSource);
    
    // ステータスでフィルタ
    const statusMapping: Record<string, Property['status']> = {
      '保有中': 'pending',
      '検討中': 'reviewing', 
      '検討断念': 'rejected',
      '売却済': 'sold'
    };
    const matchesStatus = !filter.statuses?.length || filter.statuses.some(status => statusMapping[status] === property.status);
    
    // ドロップ理由でフィルタ
    const matchesDropReason = !filter.dropReasons?.length || filter.dropReasons.includes(property.dropReason);
    
    // 検討開始日範囲でフィルタ
    const matchesStudyStartDate = (!filter.studyStartDateFrom || property.studyStartDate >= filter.studyStartDateFrom) &&
                                  (!filter.studyStartDateTo || property.studyStartDate <= filter.studyStartDateTo);
    
    // 購入日範囲でフィルタ
    const matchesPurchaseDate = (!filter.purchaseDateFrom || property.purchaseDate >= filter.purchaseDateFrom) &&
                                (!filter.purchaseDateTo || property.purchaseDate <= filter.purchaseDateTo);
    
    // その他項目でフィルタ
    const matchesOtherItems = !filter.otherItems || 
      Object.values(property).some(value => 
        String(value).toLowerCase().includes(filter.otherItems!.toLowerCase())
      );

    return matchesPrimaryUse && matchesInfoSource && matchesStatus && 
           matchesDropReason && matchesStudyStartDate && matchesPurchaseDate && 
           matchesOtherItems;
  });

  // ソート処理
  const sortedProperties = [...advancedFilteredProperties].sort((a, b) => {
    const aValue = String(a[sortColumn]).toLowerCase();
    const bValue = String(b[sortColumn]).toLowerCase();

    if (aValue < bValue) {
      return sortDirection === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortDirection === 'asc' ? 1 : -1;
    }
    return 0;
  });

  // ページネーション用にデータを分割
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedProperties = sortedProperties.slice(startIndex, endIndex);

  // ソート処理ハンドラー
  const handleSort = (column: keyof Property) => {
    if (column === sortColumn) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  // ページ変更ハンドラー
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 検索時にページを1に戻す
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  // フィルター適用時にページを1に戻す
  const handleFilterApply = (newFilter: typeof filter) => {
    applyFilter(newFilter);
    setCurrentPage(1);
  };

  // 全クリア処理
  const handleClearAll = () => {
    setSearchQuery('');
    clearFilter();
    setCurrentPage(1);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Typography 
        variant="h4" 
        component="h1" 
        sx={{ 
          mb: 3, 
          color: '#333', 
          fontWeight: 600 
        }}
      >
        物件一覧
      </Typography>

      {/* LV09: 検索とフィルターコントロール */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <TextField
          placeholder="物件名または担当者名で検索..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          variant="outlined"
          size="small"
          sx={{ flex: 1, maxWidth: 400 }}
        />
        <Button
          variant="outlined"
          size="small"
          startIcon={<FilterListIcon />}
          onClick={openDrawer}
          sx={{ 
            minWidth: 'auto',
            borderColor: 'grey.400',
            color: 'grey.700'
          }}
        >
          高度な絞り込み
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={handleClearAll}
          sx={{ minWidth: 'auto' }}
        >
          全クリア
        </Button>
      </Box>
      
      <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('name')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  物件名
                  {sortColumn === 'name' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('projectName')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  プロジェクト名
                  {sortColumn === 'projectName' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('primaryUse')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  主要用途
                  {sortColumn === 'primaryUse' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('location')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  所在地
                  {sortColumn === 'location' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('personInCharge')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  担当者名
                  {sortColumn === 'personInCharge' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('informationSource')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  情報入手ルート
                  {sortColumn === 'informationSource' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('status')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  ステータス
                  {sortColumn === 'status' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('studyStartDate')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  検討開始日
                  {sortColumn === 'studyStartDate' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
              <TableCell 
                sx={{ 
                  fontWeight: 600, 
                  color: '#666',
                  cursor: 'pointer',
                  userSelect: 'none',
                  '&:hover': { backgroundColor: '#eeeeee' }
                }}
                onClick={() => handleSort('purchaseDate')}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  購入日
                  {sortColumn === 'purchaseDate' && (
                    <IconButton size="small" sx={{ p: 0 }}>
                      {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedProperties.map((property: Property) => (
              <TableRow 
                key={property.id}
                sx={{ 
                  '&:hover': { 
                    backgroundColor: '#fafafa' 
                  } 
                }}
              >
                <TableCell>{property.name}</TableCell>
                <TableCell>{property.projectName}</TableCell>
                <TableCell>{property.primaryUse}</TableCell>
                <TableCell>{property.location}</TableCell>
                <TableCell>{property.personInCharge}</TableCell>
                <TableCell>{property.informationSource}</TableCell>
                <TableCell>{formatStatus(property.status)}</TableCell>
                <TableCell>{formatDate(property.studyStartDate)}</TableCell>
                <TableCell>{formatDate(property.purchaseDate)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* LV09: ページネーション */}
      <Pagination
        currentPage={currentPage}
        totalCount={sortedProperties.length}
        pageSize={pageSize}
        onPageChange={handlePageChange}
      />

      {/* LV09: 高度フィルタードロワー */}
      <FilterDrawer
        open={isDrawerOpen}
        onClose={closeDrawer}
        onApplyFilter={handleFilterApply}
        onClearFilter={clearFilter}
        currentFilter={filter}
      />
    </Box>
  );
}
