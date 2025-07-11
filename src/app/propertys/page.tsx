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
  Paper 
} from '@mui/material';

// LV03: データ分離とTypeScript - 型定義と外部データファイル使用
import type { Property } from '@/feature/property/types/property-lv03';
import { properties } from '@/feature/property/data/mockData-lv03';

export default function PropertysPage() {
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
            </TableRow>
          </TableHead>
          <TableBody>
            {properties.map((property: Property) => (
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
                <TableCell>{property.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
