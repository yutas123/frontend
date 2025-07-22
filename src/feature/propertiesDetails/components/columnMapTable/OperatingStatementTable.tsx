'use client';

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { operatingApiDummy } from '@/feature/propertiesDetails/components/dummy/operating';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import type { MonthKey, OperatingApiResponse, OperatingResponse } from '@/feature/propertiesDetails/types';

interface OperatingStatementTableProps {
  propertyId?: string;
}

export const OperatingStatementTable = ({ propertyId }: OperatingStatementTableProps) => {
  const { propertyDetails, isLoading, error } = usePropertyDetails(propertyId || '');

  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  // TODO: 実際の運営状況データを使用してテーブルを実装
  if (propertyDetails) {
    console.log('Operating statement data:', propertyDetails);
  }

  const { months, data } = operatingApiDummy as OperatingApiResponse;

  const incomeSubtotal: Record<MonthKey, number> = {} as Record<MonthKey, number>;
  const expenseSubtotal: Record<MonthKey, number> = {} as Record<MonthKey, number>;

  months.forEach((m: MonthKey) => {
    let inc = 0,
      exp = 0;
    data.forEach((r: OperatingResponse) => {
      const v = r.values[m] || 0;
      if (r.category === '収入') inc += v;
      else if (r.category === '支出') exp += v;
    });
    incomeSubtotal[m] = inc;
    expenseSubtotal[m] = exp;
  });

  const grandTotal: Record<MonthKey, number> = {} as Record<MonthKey, number>;
  months.forEach((m: MonthKey) => {
    grandTotal[m] = incomeSubtotal[m] - expenseSubtotal[m];
  });

  return (
    <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
      <Table
        stickyHeader
        size='small'
        sx={{
          tableLayout: 'fixed',
          minWidth: 100 + 200 + months.length * 110,
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: 100 }}>項目</TableCell>
            <TableCell sx={{ width: 200 }}>内訳</TableCell>
            {months.map((m: MonthKey) => (
              <TableCell key={m} align='right' sx={{ width: 110 }}>
                {dayjs(`${m}-01`).format('YYYY年M月')}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {/* 収入 rows */}
          {data
            .filter((r) => r.category === '収入')
            .map((r) => (
              <TableRow key={r.id} hover>
                <TableCell sx={{ width: 100 }}>
                  <Typography>{r.category}</Typography>
                </TableCell>
                <TableCell sx={{ width: 200 }}>
                  <Typography>{r.subCategory}</Typography>
                </TableCell>
                {months.map((m: MonthKey) => (
                  <TableCell key={m} align='right' sx={{ width: 110 }}>
                    {(r.values[m] || 0).toLocaleString()}
                  </TableCell>
                ))}
              </TableRow>
            ))}

          {/* 小計 収入計 */}
          <TableRow key='subtotal-income' hover sx={{ backgroundColor: 'grey.100' }}>
            <TableCell sx={{ width: 100 }}>小計</TableCell>
            <TableCell sx={{ width: 200 }}>収入計</TableCell>
            {months.map((m: MonthKey) => (
              <TableCell key={m} align='right' sx={{ width: 110 }}>
                {incomeSubtotal[m].toLocaleString()}
              </TableCell>
            ))}
          </TableRow>

          {/* 支出 rows */}
          {data
            .filter((r) => r.category === '支出')
            .map((r) => (
              <TableRow key={r.id} hover>
                <TableCell sx={{ width: 100 }}>
                  <Typography>{r.category}</Typography>
                </TableCell>
                <TableCell sx={{ width: 200 }}>
                  <Typography>{r.subCategory}</Typography>
                </TableCell>
                {months.map((m: MonthKey) => (
                  <TableCell key={m} align='right' sx={{ width: 110 }}>
                    {(r.values[m] || 0).toLocaleString()}
                  </TableCell>
                ))}
              </TableRow>
            ))}

          {/* 小計 支出計 */}
          <TableRow key='subtotal-expense' hover sx={{ backgroundColor: 'grey.100' }}>
            <TableCell sx={{ width: 100 }}>小計</TableCell>
            <TableCell sx={{ width: 200 }}>支出計</TableCell>
            {months.map((m: MonthKey) => (
              <TableCell key={m} align='right' sx={{ width: 110 }}>
                {expenseSubtotal[m].toLocaleString()}
              </TableCell>
            ))}
          </TableRow>

          {/* 合計 */}
          <TableRow key='grand-total' hover sx={{ backgroundColor: 'grey.100' }}>
            <TableCell sx={{ width: 100 }}>合計</TableCell>
            <TableCell sx={{ width: 200 }}>①−②</TableCell>
            {months.map((m: MonthKey) => (
              <TableCell key={m} align='right' sx={{ width: 110 }}>
                ({grandTotal[m].toLocaleString()})
              </TableCell>
            ))}
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
