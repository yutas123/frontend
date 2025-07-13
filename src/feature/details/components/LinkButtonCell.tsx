'use client';

import { Button, Link as MuiLink } from '@mui/material';
import type React from 'react';

interface LinkButtonCellProps {
  label: string;
  href: string;
}

const LinkButtonCell: React.FC<LinkButtonCellProps> = ({ label, href }) => {
  return (
    <MuiLink href={href} underline='none'>
      <Button>{label}</Button>
    </MuiLink>
  );
};

export default LinkButtonCell;
