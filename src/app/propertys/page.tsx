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
  TextField
} from '@mui/material';
import type React from 'react';
import { useState } from 'react';

// LV05: 検索機能 - useState と配列操作による検索実装
import type { Property } from '@/feature/property/types/property-lv04';
import { properties } from '@/feature/property/data/mockData-lv04';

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
  // LV05: 検索状態管理
  const [searchQuery, setSearchQuery] = useState('');

  // 検索フィルタリング処理
  const filteredProperties = properties.filter((property) => {
    return (
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.personInCharge.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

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

      {/* LV05: 検索フィールド */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="物件名または担当者名で検索..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          variant="outlined"
          size="small"
          sx={{ maxWidth: 400 }}
        />
      </Box>
      
      <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                物件名
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                プロジェクト名
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                主要用途
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                所在地
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                担当者名
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                ステータス
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                検討開始日
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                購入日
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredProperties.map((property: Property) => (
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
    </Box>
  );
}
