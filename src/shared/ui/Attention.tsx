import { Warning } from '@mui/icons-material';
import { type ButtonBaseProps, Paper, type SxProps, Typography, useTheme } from '@mui/material';
import { useMemo } from 'react';

export type AttentionProps = ButtonBaseProps & {
  level?: 'low' | 'middle' | 'analyzingStatus';
  children: React.ReactNode;
  sx?: SxProps;
};

const Attention = (props: AttentionProps) => {
  const { level = 'low', children, sx } = props;

  const theme = useTheme();

  const paperStyles = useMemo(() => {
    switch (level) {
      case 'low':
        return {
          color: theme.palette.text.primary,
          backgroundColor: theme.palette.blue[50],
        };
      case 'middle':
        return {
          color: theme.palette.warning.main,
          backgroundColor: 'transparent',
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
        };
      case 'analyzingStatus':
        return {
          color: theme.palette.text.primary,
          backgroundColor: theme.palette.blue[50],
          minHeight: 48,
        };
    }
  }, [level, theme]);

  const typegraphyVariant = useMemo(() => {
    if (level === 'analyzingStatus') {
      return 'body_md_regular';
    }
    return 'caption';
  }, [level]);

  return (
    <Paper
      sx={{
        px: 1,
        py: 0.5,
        width: '100%',
        borderRadius: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        alignContent: 'center',
        flexDirection: 'row',
        ...paperStyles,
        ...sx,
      }}
      elevation={0}
    >
      {level === 'middle' && <Warning />}
      <Typography variant={typegraphyVariant}>{children}</Typography>
    </Paper>
  );
};

export default Attention;
