import { Box } from '@mui/material';

export interface MainProps {
  children: React.ReactNode;
}

const Main: React.FC<MainProps> = ({ children }) => {
  return (
    <Box component='main' sx={{ flexGrow: 1 }}>
      {children}
    </Box>
  );
};

export default Main;
