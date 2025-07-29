import { Box, type SxProps } from '@mui/material';

interface LogoProps {
  sx?: SxProps;
}

const Logo = ({ sx }: LogoProps) => {
  return (
    <Box
      sx={{
        backgroundColor: '#EBEBEB',
        height: 24,
        width: 69,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...sx,
      }}
    >
      LOGO
    </Box>
  );
};

export default Logo;
