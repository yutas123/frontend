import { styled, useTheme } from '@mui/material/styles';
import { gridClasses, DataGrid as MuiDataGrid, type DataGridProps as MuiDataGridProps } from '@mui/x-data-grid';
import { useRef, useState } from 'react';
import { useColumnDragAndDrop } from './useColumnDragAndDrop';

const StyledDataGrid = styled(MuiDataGrid)<{ isDragAndDrop?: boolean }>(({ theme, isDragAndDrop }) => ({
  border: 'none',
  borderRadius: '0',
  backgroundColor: theme.palette.mode === 'light' ? '#ffffff' : '#121212',

  [`& .${gridClasses.columnHeader}`]: {
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[200] : '#FFFFFF',
    borderBottom: 'none',
    color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[600] : '#FFFFFF',
    fontWeight: 400,
    fontSize: '0.75rem',
    ...(isDragAndDrop && {
      '&:hover': {
        backgroundColor: theme.palette.secondaryBlueGray[300],
      },
      '&:has(.MuiDataGrid-columnSeparator--resizing)': {
        backgroundColor: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[200] : '#FFFFFF',
        pointerEvents: 'none',
      },
    }),
  },

  // [`& .${gridClasses.columnHeaderTitle}`]: {
  //   userSelect: 'none',
  //   pointerEvents: 'none',
  // },

  // [`& .${gridClasses.columnSeparator}`]: {
  //   display: 'none',
  // },

  [`& .${gridClasses.cell}`]: {
    color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[700] : '#FFFFFF',
    fontSize: theme.typography.body_sm_regular,
    fontWeight: 400,
    borderBottom: `1px solid ${theme.palette.mode === 'light' ? theme.palette.grey[200] : theme.palette.grey[800]}`,
  },

  [`& .${gridClasses.row}:hover`]: {
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[50] : '#2a2a2a',
  },

  [`& .${gridClasses.row}.Mui-selected`]: {
    backgroundColor:
      theme.palette.mode === 'light' ? `${theme.palette.primary.light}20` : `${theme.palette.primary.dark}20`,
    '&:hover': {
      backgroundColor:
        theme.palette.mode === 'light' ? `${theme.palette.primary.light}30` : `${theme.palette.primary.dark}30`,
    },
  },

  [`& .${gridClasses.footerContainer}`]: {
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[50] : '#1e1e1e',
    borderTop: `1px solid ${theme.palette.mode === 'light' ? theme.palette.grey[300] : theme.palette.grey[700]}`,
  },

  [`& .${gridClasses.columnHeaderTitle}`]: {
    fontWeight: 400,
  },

  [`& .${gridClasses.filler}`]: {
    '--DataGrid-rowBorderColor': 'transparent',
  },

  [`& .${gridClasses.row}`]: {
    '--DataGrid-rowBorderColor': 'transparent',
  },
}));

export interface DataGridProps extends MuiDataGridProps {
  isDragAndDrop?: boolean;
}

export const DataGrid: React.FC<DataGridProps> = ({
  columns: originalColumns,
  isDragAndDrop = true,
  ...otherProps
}) => {
  const dataGridRef = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState([...originalColumns]);
  const theme = useTheme();
  useColumnDragAndDrop(isDragAndDrop, dataGridRef, columns, setColumns, {
    hover: theme.palette.secondaryBlueGray[300],
  });

  return (
    <StyledDataGrid
      ref={dataGridRef}
      {...otherProps}
      columns={columns}
      isDragAndDrop={isDragAndDrop}
      disableColumnMenu
      hideFooter={true}
    />
  );
};
