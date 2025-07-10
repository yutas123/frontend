import { Notifications } from '@mui/icons-material';
import { Badge, badgeClasses, IconButton } from '@mui/material';
import { useRouter } from 'next/navigation';

const MenuButton = () => {
  const router = useRouter();
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    router.push('/notifications');
  };

  return (
    <IconButton key='notifications' sx={{ color: 'common.white' }} onClick={handleClick}>
      <Badge
        color='warning'
        variant='dot'
        sx={{
          [`& .${badgeClasses.dot}`]: {
            top: 0,
            right: 0,
          },
        }}
      >
        <Notifications />
      </Badge>
    </IconButton>
  );
};

export default MenuButton;
