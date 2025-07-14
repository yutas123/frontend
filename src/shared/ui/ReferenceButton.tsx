import { ChevronRight } from '@mui/icons-material';
import { ButtonBase, type ButtonBaseProps } from '@mui/material';

export type ReferenceButtonProps = ButtonBaseProps & {
  children: React.ReactNode;
  onClick?: () => void;
};

const ReferenceButton = (props: ReferenceButtonProps) => {
  const { children, onClick, ...rest } = props;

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
        backgroundColor: (theme) => theme.palette.common.white,
        color: (theme) => theme.palette.secondaryBlueGray[600],
        border: (theme) => `1px solid ${theme.palette.secondary_state.outlinedBorder}`,
        fontSize: '0.75rem',
        fontWeight: 400,
        pl: 1,
        pr: 0.5,
        py: 0.375,
        borderRadius: 1,
      }}
    >
      {children}
      <ChevronRight sx={{ fontSize: '1.125rem', fill: (theme) => theme.palette.action.active }} />
    </ButtonBase>
  );
};

export default ReferenceButton;
