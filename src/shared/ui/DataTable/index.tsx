'use client';

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Paper,
  Box,
  Typography,
} from '@mui/material';

export interface DataTableColumn<T> {
  id: keyof T;
  label: string;
  minWidth?: number;
  sortable?: boolean;
  format?: (value: string) => React.ReactNode;
  renderCell?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  onSort?: (column: keyof T, direction: 'asc' | 'desc') => void;
  sortColumn?: keyof T;
  sortDirection?: 'asc' | 'desc';
  emptyMessage?: string;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  onRowClick,
  onSort,
  sortColumn,
  sortDirection = 'asc',
  emptyMessage = 'データがありません',
}: DataTableProps<T>) {
  const handleSort = (column: keyof T) => {
    if (onSort) {
      const newDirection = sortColumn === column && sortDirection === 'asc' ? 'desc' : 'asc';
      onSort(column, newDirection);
    }
  };

  return (
    <TableContainer component={Paper} sx={{ width: '100%', overflow: 'hidden', boxShadow: 1 }}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={String(column.id)}
                sx={{
                  minWidth: column.minWidth,
                  fontWeight: 'bold',
                  backgroundColor: 'grey.50',
                  borderBottom: '2px solid',
                  borderBottomColor: 'divider',
                  fontSize: '0.875rem',
                }}
              >
                {column.sortable && onSort ? (
                  <TableSortLabel
                    active={sortColumn === column.id}
                    direction={sortColumn === column.id ? sortDirection : 'asc'}
                    onClick={() => handleSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                ) : (
                  column.label
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center">
                <Box sx={{ py: 4 }}>
                  <Typography color="text.secondary">{emptyMessage}</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => (
              <TableRow
                hover
                key={row.id || index}
                onClick={() => onRowClick?.(row)}
                sx={{
                  cursor: onRowClick ? 'pointer' : 'default',
                  '&:hover': {
                    backgroundColor: onRowClick ? 'action.hover' : 'transparent',
                  },
                }}
              >
                {columns.map((column) => (
                  <TableCell 
                    key={String(column.id)}
                    sx={{
                      fontSize: '0.875rem',
                      py: 1.5,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: column.minWidth,
                    }}
                  >
                    {column.renderCell
                      ? column.renderCell(row)
                      : column.format
                      ? column.format(String(row[column.id]))
                      : String(row[column.id])}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}