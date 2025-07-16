'use client';

import { Pagination as MuiPagination, Stack, Typography } from '@mui/material';
import type React from 'react';

export interface PaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = (props) => {
  const { currentPage, totalCount, pageSize, onPageChange } = props;
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <Stack
      direction='row'
      justifyContent='start'
      alignItems='center'
      sx={{
        mb: 2,
        ml: 4,
      }}
    >
      <Typography variant='body2' color='text.secondary' sx={{ mr: 2 }}>
        全{totalCount}件
      </Typography>
      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => onPageChange(page)}
        color='primary'
        variant='outlined'
        shape='rounded'
        showFirstButton
        showLastButton
      />
    </Stack>
  );
};

export default Pagination;
