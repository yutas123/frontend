import { styled } from '@mui/material/styles';
import { gridClasses, DataGrid as MuiDataGrid, type DataGridProps as MuiDataGridProps } from '@mui/x-data-grid';

const StyledDataGrid = styled(MuiDataGrid)(({ theme }) => ({
  border: 'none',
  borderRadius: '0',
  backgroundColor: theme.palette.mode === 'light' ? '#ffffff' : '#121212',

  [`& .${gridClasses.columnHeader}`]: {
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[200] : '#FFFFFF',
    borderBottom: 'none',
    color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[600] : '#FFFFFF',
    fontWeight: 400,
    fontSize: '0.75rem',
  },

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

  '& .MuiDataGrid-filler': {
    '--DataGrid-rowBorderColor': 'transparent',
  },

  '& .MuiDataGrid-row': {
    '--DataGrid-rowBorderColor': 'transparent',
  },
}));

export interface DataGridProps extends MuiDataGridProps {
  // 追加のプロパティをここに定義
}

export const DataGrid: React.FC<DataGridProps> = (props) => {
  return <StyledDataGrid {...props} disableColumnMenu hideFooter={true} />;
};
