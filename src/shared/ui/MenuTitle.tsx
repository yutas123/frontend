import { Typography } from '@mui/material';

const MenuTitle = ({ title }: { title: string }) => {
  return (
    <Typography
      sx={{
        color: (theme) => theme.palette.secondaryBlueGray['500'],
        fontSize: '0.625rem',
        fontWeight: 500,
        lineHeight: '1.4',
        pt: 1,
        px: 2,
      }}
      variant='input_label'
    >
      {title}
    </Typography>
  );
};

export default MenuTitle;
