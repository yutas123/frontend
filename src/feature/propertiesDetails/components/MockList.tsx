import { Box, Divider, List, ListItem, ListItemButton, ListItemText, Stack } from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';
import useBasePath from '@/shared/utils/hooks/useBasePath';

export const SideNaviList = () => {
  const router = useRouter();
  const pathname = usePathname();
  const bathPath = useBasePath();
  function createData(id: string, jaName: string, enName: string) {
    return {
      id,
      jaName,
      enName,
    };
  }

  function generateUrl(name: string, id: string) {
    const str = `${bathPath}/properties/details/${name}/?property_id=${id}`;
    router.push(str);
  }

  const handleClick = (name: string, id: string) => {
    generateUrl(name, id);
  };

  const navNames = [
    createData('01', '物件情報(土地)', 'land'),
    createData('02', '物件情報(建物)', 'building'),
    createData('03', 'レントロール', 'rent-roll'),
    createData('04', '収支管理', 'operating-statement'),
    createData('05', '保守点検', 'maintenance-inspection'),
    createData('06', '入居者情報', 'tenant-information'),
  ];

  const isSelected = (name: string) => {
    return pathname.includes(name);
  };

  return (
    <Box sx={{ width: '260px' }}>
      <List>
        {navNames.map((data) => (
          <Stack key={data.id}>
            <ListItem key={data.id}>
              <ListItemButton onClick={() => handleClick(data.enName, data.id)} selected={isSelected(data.enName)}>
                <ListItemText primary={data.jaName} />
              </ListItemButton>
            </ListItem>
            <Divider />
          </Stack>
        ))}
      </List>
    </Box>
  );
};
