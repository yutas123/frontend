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
  Button,
  Alert,
  Skeleton
} from '@mui/material';
import type React from 'react';
import { useState, useMemo, useCallback } from 'react';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import FilterListIcon from '@mui/icons-material/FilterList';

// LV10: 完全版 - 全機能統合・最適化・エラーハンドリング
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
  // LV10: 完全版 - 全機能統合・最適化・エラーハンドリング
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<keyof Property>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const pageSize = 10;

  // 高度フィルタリング用のカスタムフック
  const { filter, isDrawerOpen, openDrawer, closeDrawer, applyFilter, clearFilter } = usePropertyFilter();

  // LV10: useMemoによる検索フィルタリング処理の最適化
  const searchFilteredProperties = useMemo(() => {
    try {
      if (!searchQuery.trim()) return mockProperties;
      
      return mockProperties.filter((property) => {
        return (
          property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.personInCharge.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.location.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });
    } catch (err) {
      setError('検索処理中にエラーが発生しました');
      return mockProperties;
    }
  }, [searchQuery]);

  // LV10: useMemoによる高度フィルタリング処理の最適化
  const advancedFilteredProperties = useMemo(() => {
    try {
      return searchFilteredProperties.filter((property) => {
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
            String(value).toLowerCase().includes(filter.otherItems?.toLowerCase() || '')
          );

        return matchesPrimaryUse && matchesInfoSource && matchesStatus && 
               matchesDropReason && matchesStudyStartDate && matchesPurchaseDate && 
               matchesOtherItems;
      });
    } catch (err) {
      setError('フィルタリング処理中にエラーが発生しました');
      return searchFilteredProperties;
    }
  }, [searchFilteredProperties, filter]);

  // LV10: useMemoによるソート処理の最適化
  const sortedProperties = useMemo(() => {
    try {
      return [...advancedFilteredProperties].sort((a, b) => {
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
    } catch (err) {
      setError('ソート処理中にエラーが発生しました');
      return advancedFilteredProperties;
    }
  }, [advancedFilteredProperties, sortColumn, sortDirection]);

  // LV10: useMemoによるページネーション処理の最適化
  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedProperties.slice(startIndex, endIndex);
  }, [sortedProperties, currentPage, pageSize]);

  // LV10: useCallbackによるイベントハンドラーの最適化
  const handleSort = useCallback((column: keyof Property) => {
    setIsLoading(true);
    setTimeout(() => {
      if (column === sortColumn) {
        setSortDirection(prevDirection => prevDirection === 'asc' ? 'desc' : 'asc');
      } else {
        setSortColumn(column);
        setSortDirection('asc');
      }
      setIsLoading(false);
    }, 100);
  }, [sortColumn]);

  const handlePageChange = useCallback((page: number) => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsLoading(false);
    }, 100);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
    setError(null);
  }, []);

  const handleFilterApply = useCallback((newFilter: typeof filter) => {
    setIsLoading(true);
    setTimeout(() => {
      applyFilter(newFilter);
      setCurrentPage(1);
      setError(null);
      setIsLoading(false);
    }, 200);
  }, [applyFilter]);

  const handleClearAll = useCallback(() => {
    setSearchQuery('');
    clearFilter();
    setCurrentPage(1);
    setError(null);
  }, [clearFilter]);

  // LV10: エラー状態の表示
  if (error) {
    return (
      <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Box>
    );
  }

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
        role="heading"
        aria-level={1}
      >
        物件一覧
      </Typography>

      {/* LV10: 検索とフィルターコントロール */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <TextField
          placeholder="物件名、担当者名、所在地で検索..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          variant="outlined"
          size="small"
          sx={{ flex: 1, maxWidth: 400 }}
          aria-label="物件検索"
          disabled={isLoading}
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
          aria-label="高度な絞り込みを開く"
          disabled={isLoading}
        >
          高度な絞り込み
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={handleClearAll}
          sx={{ minWidth: 'auto' }}
          aria-label="全ての検索・フィルターをクリア"
          disabled={isLoading}
        >
          全クリア
        </Button>
      </Box>

      {/* LV10: 検索結果の件数表示 */}
      {searchQuery && (
        <Typography variant="body2" sx={{ mb: 2, color: 'grey.600' }}>
          「{searchQuery}」の検索結果: {sortedProperties.length}件
        </Typography>
      )}
      
      <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
        <Table role="table" aria-label="物件一覧テーブル">
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              {[
                { key: 'name', label: '物件名' },
                { key: 'projectName', label: 'プロジェクト名' },
                { key: 'primaryUse', label: '主要用途' },
                { key: 'location', label: '所在地' },
                { key: 'personInCharge', label: '担当者名' },
                { key: 'informationSource', label: '情報入手ルート' },
                { key: 'status', label: 'ステータス' },
                { key: 'studyStartDate', label: '検討開始日' },
                { key: 'purchaseDate', label: '購入日' }
              ].map(({ key, label }) => (
                <TableCell 
                  key={key}
                  sx={{ 
                    fontWeight: 600, 
                    color: '#666',
                    cursor: 'pointer',
                    userSelect: 'none',
                    '&:hover': { backgroundColor: '#eeeeee' }
                  }}
                  onClick={() => handleSort(key as keyof Property)}
                  role="columnheader"
                  aria-sort={sortColumn === key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {label}
                    {sortColumn === key && (
                      <IconButton size="small" sx={{ p: 0 }} aria-label={`${label}で${sortDirection === 'asc' ? '昇順' : '降順'}ソート中`}>
                        {sortDirection === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                      </IconButton>
                    )}
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              // LV10: ローディング状態の表示
              Array.from({ length: pageSize }).map((_, index) => (
                <TableRow key={`skeleton-${index}`}>
                  {Array.from({ length: 9 }).map((_, cellIndex) => (
                    <TableCell key={`skeleton-cell-${cellIndex}`}>
                      <Skeleton variant="text" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : paginatedProperties.length === 0 ? (
              // LV10: データが無い場合の表示
              <TableRow>
                <TableCell colSpan={9} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body1" color="grey.500">
                    {searchQuery || Object.keys(filter).length > 0 
                      ? '検索条件に一致する物件が見つかりませんでした' 
                      : '物件データがありません'
                    }
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedProperties.map((property: Property) => (
                <TableRow 
                  key={property.id}
                  sx={{ 
                    '&:hover': { 
                      backgroundColor: '#fafafa' 
                    } 
                  }}
                  role="row"
                >
                  <TableCell role="cell">{property.name}</TableCell>
                  <TableCell role="cell">{property.projectName}</TableCell>
                  <TableCell role="cell">{property.primaryUse}</TableCell>
                  <TableCell role="cell">{property.location}</TableCell>
                  <TableCell role="cell">{property.personInCharge}</TableCell>
                  <TableCell role="cell">{property.informationSource}</TableCell>
                  <TableCell role="cell">{formatStatus(property.status)}</TableCell>
                  <TableCell role="cell">{formatDate(property.studyStartDate)}</TableCell>
                  <TableCell role="cell">{formatDate(property.purchaseDate)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* LV10: ページネーション */}
      {!isLoading && sortedProperties.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalCount={sortedProperties.length}
          pageSize={pageSize}
          onPageChange={handlePageChange}
        />
      )}

      {/* LV10: 高度フィルタードロワー */}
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
