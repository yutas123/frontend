'use client';

import { Box, Button, Typography } from '@mui/material';
import { PropertyTable } from '@/feature/properties/components/PropertyTable';
import { usePropertyListPage } from '@/feature/properties/hooks/usePropertyListPage';
import { Search } from '@/shared/ui/Search';
import { Title } from '@/shared/ui/Title';
import { useHead } from '@/modules/head';

export function PropertyListPage() {
  const { meta } = useHead({ title: '物件一覧' });
  const {
    query,
    currentPage,
    sortColumn,
    sortDirection,
    pageSize,
    properties,
    totalCount,
    handleSort,
    handlePageChange,
    handlePropertyClick,
    handleFilterChange,
    handleSearch,
  } = usePropertyListPage();

  return (
    <Box sx={{ p: 3 }}>
      <Title
        sx={{ mb: 3 }}
        leftSlot={[
          <Typography key='title' variant='h5' component='h1'>
            {meta.title}
          </Typography>,
        ]}
        centerSlot={[
          <Search key='search' placeholder='入力してください' searchValue={query} onSearch={handleSearch} />,
        ]}
        rightSlot={[
          <Button key='register' variant='contained'>
            物件登録
          </Button>,
        ]}
      />

      <PropertyTable
        properties={properties}
        onPropertyClick={handlePropertyClick}
        onSort={handleSort}
        currentPage={currentPage}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onFilterChange={handleFilterChange}
      />
    </Box>
  );
}
