'use client';

import EditIcon from '@mui/icons-material/Edit';
import {
  IconButton,
  Table as MuiTable,
  Paper,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material';
import { Box } from '@mui/system';
import { useEffect, useState } from 'react';
import ReferenceButton from '@/shared/ui/ReferenceButton';
import { dummySummaryData, type SummaryRow } from './dummyData/dummySummaryData';

export const SummaryMockTable = () => {
  const [rows, setRows] = useState<SummaryRow[]>([]);
  const [editingRowIndex, setEditingRowIndex] = useState<number | null>(null);
  const [editedValue, setEditedValue] = useState<string>('');

  useEffect(() => {
    // TODO：物件詳細API呼び出し
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      setRows(dummySummaryData);
    };

    fetchData();
  }, []);

  const handleEditClick = (index: number, currentValue: string) => {
    setEditingRowIndex(index);
    setEditedValue(currentValue);
  };

  // TODO：変更保存するAPI実装
  const handleBlur = (index: number) => {
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, content: editedValue } : row)));
    setEditingRowIndex(null);
  };

  // TODO：APIから取得した物件IDと書類ID
  const propertyId = '1';
  const documentId = '2';
  const url = `/properties/documents/details/?property_id=${propertyId}&document_id=${documentId}`;

  return (
    <TableContainer component={Paper}>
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
          {rows.map((data, index) => (
            <TableRow key={`${data.item}-${index}`}>
              <TableCell variant='head'>{data.item}</TableCell>

              <TableCell sx={{ width: 450 }}>
                {editingRowIndex === index ? (
                  <Box sx={{ margin: '-19px', padding: 0 }}>
                    <TextField
                      value={editedValue}
                      onChange={(e) => setEditedValue(e.target.value)}
                      onBlur={() => handleBlur(index)}
                      autoFocus
                      fullWidth
                      variant='outlined'
                      sx={{
                        '& .MuiOutlinedInput-root': { borderRadius: 0 },
                      }}
                    />
                  </Box>
                ) : (
                  <Box
                    sx={{
                      margin: '-19px',
                      padding: '16px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ flex: 1 }}>{data.content}</span>
                    <IconButton size='small' onClick={() => handleEditClick(index, data.content)}>
                      <EditIcon fontSize='small' color='primary' />
                    </IconButton>
                  </Box>
                )}
              </TableCell>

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
                    {data.referenceSource}
                  </Box>
                  <ReferenceButton
                    onClick={() => {
                      window.open(url, '_blank');
                    }}
                  >
                    参照箇所
                  </ReferenceButton>
                </Box>
              </TableCell>

              <TableCell>{data.lastUpdatedDateAndTime}</TableCell>
              <TableCell>{data.updater}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};
