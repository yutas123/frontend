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
  IconButton
} from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

// LV07: ページネーション - データ分割とページング実装
import type { Property } from '@/feature/property/types/property-lv04';
import { properties } from '@/feature/property/data/mockData-lv07';
import { Pagination } from '@/shared/ui/Pagination';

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
  // LV07: 検索、ソート、ページネーション状態管理
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<keyof Property>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5; // LV07: 5件ずつ表示でページネーションを実感しやすく

  // 検索フィルタリング処理
  const filteredProperties = properties.filter((property) => {
    return (
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.personInCharge.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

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

      {/* LV07: 検索フィールド */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="物件名または担当者名で検索..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          variant="outlined"
          size="small"
          sx={{ maxWidth: 400 }}
        />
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

      {/* LV07: ページネーション */}
      <Pagination
        currentPage={currentPage}
        totalCount={sortedProperties.length}
        pageSize={pageSize}
        onPageChange={handlePageChange}
      />
    </Box>
  );
}
