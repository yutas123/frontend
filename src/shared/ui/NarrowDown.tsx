import { ChevronLeft, FilterList } from '@mui/icons-material';
import { ButtonBase, type ButtonBaseProps, type SxProps } from '@mui/material';
import { useEffect, useState } from 'react';

export type NarrowDownProps = ButtonBaseProps & {
  isOpen?: boolean;
  onClick: () => void;
  sx?: SxProps;
};

const NarrowDown = (props: NarrowDownProps) => {
  const { isOpen, onClick, sx } = props;
  const [showOpen, setShowOpen] = useState(isOpen ?? false);

  useEffect(() => {
    setShowOpen(isOpen ?? false);
  }, [isOpen]);

  const handleClick = () => {
    onClick?.();
    setShowOpen(!showOpen);
  };
  return (
    <ButtonBase
      component='button'
      className='narrow-down-button'
      onClick={handleClick}
      sx={{
        borderRadius: '0 20px 20px 0',
        backgroundColor: (theme) => theme.palette.secondaryBlueGray[800],
        color: (theme) => theme.palette.common.white,
        fontSize: '1rem',
        width: 40,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...sx,
      }}
    >
      {showOpen ? <ChevronLeft color='inherit' /> : <FilterList color='inherit' />}
    </ButtonBase>
  );
};

export default NarrowDown;
