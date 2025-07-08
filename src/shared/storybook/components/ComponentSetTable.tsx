import { Box, type SxProps } from '@mui/material';
import type { Theme } from '@mui/material/styles';

export interface ComponentSetTableProps<CellType, T extends { matrix: ReadonlyArray<ReadonlyArray<CellType>> }> {
  componentSet: T;
  RenderComponent: React.ElementType<any>;
  args?: any;
  sx?: SxProps<Theme>;
}

export const ComponentSetTable = <CellType, T extends { matrix: ReadonlyArray<ReadonlyArray<CellType>> }>({
  componentSet,
  RenderComponent,
  args,
  sx,
}: ComponentSetTableProps<CellType, T>) => (
  <Box
    sx={{
      width: 'auto',
      display: 'grid',
      gap: 0,
      gridTemplateColumns: `repeat(${componentSet.matrix[0]?.length || 1}, 1fr)`,
      justifyItems: 'center',
      alignItems: 'center',
      ...sx,
    }}
  >
    {componentSet.matrix.map((row, ri) =>
      row.map((cellProps, ci) => (
        <Box
          // biome-ignore lint/suspicious/noArrayIndexKey: マトリックスのセルには一意のキーが必要
          key={`cell-${ri}-${ci}`}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '24px',
            '& > *': {
              flex: 1,
            },
          }}
        >
          <RenderComponent {...args} {...cellProps}>
            {args?.children}
          </RenderComponent>
        </Box>
      ))
    )}
  </Box>
);
