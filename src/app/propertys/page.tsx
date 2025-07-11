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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Button
} from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';

// LV08: 基本フィルタリング - カスタムフックと複数条件フィルタ
import type { Property } from '@/feature/property/types/property-lv04';
import { properties } from '@/feature/property/data/mockData-lv07';
import { Pagination } from '@/shared/ui/Pagination';
import { usePropertyFilter } from '@/feature/property/hooks/usePropertyFilter-lv08';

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
  // LV08: 検索、ソート、ページネーション、フィルタリング状態管理
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<keyof Property>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // カスタムフック使用
  const { filter, applyFilter, clearFilter, filterProperties } = usePropertyFilter();

  // 検索フィルタリング処理
  const searchFilteredProperties = properties.filter((property) => {
    return (
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.personInCharge.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // 基本フィルタリング処理
  const filteredProperties = filterProperties(searchFilteredProperties);

  // ソート処理
  const sortedProperties = [...filteredProperties].sort((a, b) => {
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

  // フィルター変更時にページを1に戻す
  const handleFilterChange = (newFilter: typeof filter) => {
    applyFilter(newFilter);
    setCurrentPage(1);
  };

  // 主要用途とステータスの選択肢を取得
  const primaryUseOptions = [...new Set(properties.map(p => p.primaryUse))];
  const statusOptions: Property['status'][] = ['pending', 'reviewing', 'approved', 'rejected', 'sold'];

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

      {/* LV08: 検索とフィルター */}
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="物件名または担当者名で検索..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              variant="outlined"
              size="small"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>主要用途</InputLabel>
              <Select
                value={filter.primaryUse}
                label="主要用途"
                onChange={(e) => handleFilterChange({ ...filter, primaryUse: e.target.value })}
              >
                <MenuItem value="">全て</MenuItem>
                {primaryUseOptions.map((use) => (
                  <MenuItem key={use} value={use}>{use}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>ステータス</InputLabel>
              <Select
                value={filter.status}
                label="ステータス"
                onChange={(e) => handleFilterChange({ ...filter, status: e.target.value as Property['status'] })}
              >
                <MenuItem value="">全て</MenuItem>
                {statusOptions.map((status) => (
                  <MenuItem key={status} value={status}>
                    {status === 'pending' && '保有中'}
                    {status === 'reviewing' && '検討中'}
                    {status === 'approved' && '承認済'}
                    {status === 'rejected' && '却下'}
                    {status === 'sold' && '売却済'}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<FilterListIcon />}
                sx={{ minWidth: 'auto' }}
              >
                絞込
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<ClearIcon />}
                onClick={() => {
                  clearFilter();
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                sx={{ minWidth: 'auto' }}
              >
                クリア
              </Button>
            </Box>
          </Grid>
        </Grid>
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
                <TableCell>{formatStatus(property.status)}</TableCell>
                <TableCell>{formatDate(property.studyStartDate)}</TableCell>
                <TableCell>{formatDate(property.purchaseDate)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* LV08: ページネーション */}
      <Pagination
        currentPage={currentPage}
        totalCount={sortedProperties.length}
        pageSize={pageSize}
        onPageChange={handlePageChange}
      />
    </Box>
  );
}
