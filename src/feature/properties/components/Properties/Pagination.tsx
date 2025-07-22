'use client';

import { Pagination as MuiPagination, Stack, Typography } from '@mui/material';
import type React from 'react';
import { useMemo } from 'react';

export interface PaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = (props) => {
  const { currentPage, totalCount, pageSize, onPageChange } = props;
  const totalPages = Math.ceil(totalCount / pageSize);
  const currentCount = useMemo(() => {
    return (currentPage - 1) * pageSize + 1;
  }, [currentPage, pageSize]);
  return (
    <Stack
      direction='row'
      justifyContent='start'
      alignItems='center'
      sx={{
        mb: 1,
        ml: 4,
      }}
    >
      <Typography variant='body_sm_regular' sx={{ mr: 1 }}>
        {currentCount}/{totalCount}件
      </Typography>
      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => onPageChange(page)}
        color='secondary'
        shape='rounded'
        size='small'
      />
    </Stack>
  );
};

export default Pagination;
