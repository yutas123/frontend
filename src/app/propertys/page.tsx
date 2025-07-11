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

// LV02: Material-UI導入版 - HTMLテーブルをMaterial-UIに置き換え
export default function PropertysPage() {
  // ハードコードされた物件データ（3件のみ）
  const properties = [
    {
      id: '1',
      name: '三井物産ビル',
      primaryUse: '住宅',
      personInCharge: '田中ゆうき'
    },
    {
      id: '2',
      name: '大手町パークビル',
      primaryUse: '事務所',
      personInCharge: '五十嵐な'
    },
    {
      id: '3',
      name: '大手町ビル',
      primaryUse: '倉庫・工場',
      personInCharge: '田中ゆうき'
    }
  ];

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
                主要用途
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#666' }}>
                担当者名
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {properties.map((property) => (
              <TableRow 
                key={property.id}
                sx={{ 
                  '&:hover': { 
                    backgroundColor: '#fafafa' 
                  } 
                }}
              >
                <TableCell>{property.name}</TableCell>
                <TableCell>{property.primaryUse}</TableCell>
                <TableCell>{property.personInCharge}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
