'use client';

import { Box, Typography } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import { useState } from 'react';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import type { RentrollDetailsResponse } from '../../types/details';
import { rentrollDummy } from '../dummy/rentroll';
import { GenericDataGrid } from '../GenericDataGrid';
import TenantDetailsModal from '../TenantDetailsModal';

interface RentrollTableProps {
  propertyId?: string;
}

export default function RentrollTable({ propertyId }: RentrollTableProps) {
  const [isModalOpen, setModalOpen] = useState(false);
  const [_activeRow, setActiveRow] = useState<RentrollDetailsResponse | null>(null);
  const { propertyDetails, isLoading, error } = usePropertyDetails(propertyId || '');
  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  // TODO: 実際のレントロールデータを使用してテーブルを実装
  // propertyDetails には API から取得したデータが含まれています
  console.log('rentroll data:', propertyDetails);

  const handleOpen = (row: RentrollDetailsResponse) => {
    setActiveRow(row);
    setModalOpen(true);
  };
  const handleClose = () => {
    setModalOpen(false);
    setActiveRow(null);
  };
  //ソート設定用確認
  const columns: GridColDef<RentrollDetailsResponse>[] = [
    { field: 'floor', headerName: '階数', width: 50 },
    { field: 'section', headerName: '区画', width: 50, sortable: false },
    {
      field: 'tenantName',
      headerName: 'テナント名',
      width: 150,
      sortable: false,
      renderCell: ({ row }) => (
        <Box display='flex' alignItems='center' height='100%'>
          <Typography onClick={() => handleOpen(row)}>{row.tenantName}</Typography>
        </Box>
      ),
    },
    { field: 'usage', headerName: '用途', width: 100 },
    { field: 'contractType', headerName: '契約形態', width: 100 },
    { field: 'rentMonthly', headerName: '賃料(月額)', width: 120 },
    { field: 'rentPerUnit', headerName: '賃料(単価)', width: 120 },
    { field: 'commonFeeMonthly', headerName: '共益費(月額)', width: 120 },
    { field: 'commonFeePerUnit', headerName: '共益費(単価)', width: 120 },
    { field: 'contractStartDate', headerName: '契約開始日', width: 120 },
    { field: 'contractEndDate', headerName: '契約終了日', width: 120 },
    { field: 'rentalAreaSqm', headerName: '賃貸面積(m²)', width: 120 },
    { field: 'rentalAreaTsubo', headerName: '賃貸面積(坪)', width: 120 },
    { field: 'depositAmount', headerName: '敷金', width: 120 },
    { field: 'depositMonths', headerName: '敷金月数', width: 120 },
    {
      field: 'initialContractStartDate',
      headerName: '初回契約開始日',
      width: 120,
      valueGetter: (_value, row) => (row.initialContractStartDate ? new Date(row.initialContractStartDate) : null),
      valueFormatter: (value) => (value ? dayjs(value).format('YYYY/MM/DD') : ''),
    },
    { field: 'note', headerName: '備考', width: 120 },
    { field: 'reference', headerName: '参照元', width: 200 },
    {
      field: 'lastUpdated',
      headerName: '最終更新日時(更新者)',
      width: 120,
      valueGetter: (_value, row) => (row.lastUpdated ? new Date(row.lastUpdated) : null),
      valueFormatter: (value) => (value ? dayjs(value).format('YYYY/MM/DD HH:mm') : ''),
    },
  ];

  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  // TODO: 実際のレントロールデータを使用してテーブルを実装
  if (propertyDetails) {
    console.log('Rentroll data:', propertyDetails);
  }

  return (
    <>
      <GenericDataGrid rows={rentrollDummy} columns={columns} />
      <TenantDetailsModal open={isModalOpen} onClose={handleClose} />
    </>
  );
}
