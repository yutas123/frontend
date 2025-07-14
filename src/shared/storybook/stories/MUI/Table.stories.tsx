import { Table as MuiTable, Paper, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiTable> = {
  title: 'MUI/Table',
  component: MuiTable,
  parameters: {
    ...createMuiParameters('table'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

interface Data {
  id: number;
  label: string;
  cal: number;
  fat: number;
  protein: number;
}

const rows: Data[] = [
  { id: 1, label: 'Label', cal: 100, fat: 6.0, protein: 4.0 },
  { id: 2, label: 'Label', cal: 200, fat: 9.0, protein: 4.3 },
  { id: 3, label: 'Label', cal: 300, fat: 16.0, protein: 6.0 },
  { id: 4, label: 'Label', cal: 400, fat: 3.7, protein: 4.3 },
  { id: 5, label: 'Label', cal: 500, fat: 16.0, protein: 3.9 },
];

const TableHeadComponent = (props: React.ComponentProps<typeof MuiTable>) => (
  <MuiTable {...props}>
    <TableHead>
      <TableRow>
        <TableCell>Name</TableCell>
        <TableCell>Cal</TableCell>
        <TableCell>Fat</TableCell>
        <TableCell>Protein</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id}>
          <TableCell variant='head'>{row.label}</TableCell>
          <TableCell>{row.cal}</TableCell>
          <TableCell>{row.fat}</TableCell>
          <TableCell>{row.protein}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </MuiTable>
);

export const Table: Story = {
  args: {
    size: 'medium',
  },
  render: (args) => <TableHeadComponent {...args} />,
};
