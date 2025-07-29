import { Box } from '@mui/system';

type PDFBoundingBoxProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  thickness: number;
  content: string;
};

export const PDFBoundingBox: React.FC<PDFBoundingBoxProps> = ({ x, y, width, height, color, thickness, content }) => {
  return (
    <Box
      sx={{
        position: 'absolute',
        left: `round(down, var(--total-scale-factor) * ${x}px, var(--scale-round-x))`,
        top: `round(down, var(--total-scale-factor) * ${y}px, var(--scale-round-y))`,
        width: `round(down, var(--total-scale-factor) * ${width}px, var(--scale-round-x))`,
        height: `round(down, var(--total-scale-factor) * ${height}px, var(--scale-round-y))`,
        border: `${thickness}px solid ${color}`,
        backgroundColor: 'transparent',
        zIndex: 100,
        boxSizing: 'border-box',
      }}
    >
      {/* TODO: テキストはホバーで表示？ */}
      {/* {content} */}
    </Box>
  );
};
