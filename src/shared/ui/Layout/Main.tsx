import { Stack, type StackProps } from '@mui/system';

export interface MainProps extends StackProps {
  children: React.ReactNode;
}

const Main: React.FC<MainProps> = ({ children, ...props }) => {
  return (
    <Stack component='main' {...props}>
      {children}
    </Stack>
  );
};

export default Main;
