import ErrorIcon from '@mui/icons-material/Error';
import { Box, ButtonBase, type ButtonBaseProps, Typography } from '@mui/material';

export type TabButtonProps = ButtonBaseProps & {
  children: React.ReactNode;
  caption?: string;
  onClick?: () => void;
  isError?: boolean;
  isSelected?: boolean;
};

const TabButton = (props: TabButtonProps) => {
  const { children, caption, onClick, isError, isSelected, ...rest } = props;

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <ButtonBase
      {...rest}
      onClick={handleClick}
      sx={{
        backgroundColor: (theme) => (!isSelected ? theme.palette.common.white : theme.palette.secondaryBlueGray[100]),
        color: (theme) => theme.palette.secondaryBlueGray[600],
        border: (theme) =>
          `1px solid ${!isSelected ? theme.palette.secondaryBlueGray[200] : theme.palette.secondaryBlueGray[100]}`,
        transition: (theme) =>
          theme.transitions.create(['background-color', 'color'], {
            duration: theme.transitions.duration.shortest,
          }),
        fontSize: '0.75rem',
        fontWeight: 400,
        p: 1,
        borderRadius: 1,
      }}
    >
      <Box
        component='span'
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.25,
        }}
      >
        <Typography variant='body_sm_bold'>{children}</Typography>
        {caption && <Typography variant='body_sm_regular'>{caption}</Typography>}
        {isError && <ErrorIcon color='warning' sx={{ fontSize: '1rem' }} />}
      </Box>
    </ButtonBase>
  );
};

export default TabButton;
