import { ChevronRight, FilterList } from '@mui/icons-material';
import { ButtonBase, type ButtonBaseProps } from '@mui/material';
import { useEffect, useState } from 'react';

export type NarrowDownProps = ButtonBaseProps & {
  isOpen?: boolean;
  onClick: () => void;
};

const NarrowDown = (props: NarrowDownProps) => {
  const { isOpen, onClick } = props;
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
      }}
    >
      {showOpen ? <ChevronRight color='inherit' /> : <FilterList color='inherit' />}
    </ButtonBase>
  );
};

export default NarrowDown;
