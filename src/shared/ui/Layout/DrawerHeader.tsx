import { styled } from '@mui/material/styles';

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  // TODO: 使い方確認
  // ...theme.mixins.toolbar,
  [theme.breakpoints.up('xs')]: {
    minHeight: 40,
    height: 40,
  },
}));

export default DrawerHeader;
