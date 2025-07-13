'use client';

import { Divider, List, ListItem, ListItemButton, ListItemText } from '@mui/material';

type NavItem = { ja: string; en: string };

const navItems: NavItem[] = [
  { ja: '物件情報(土地)', en: 'land' },
  { ja: '物件情報(建物)', en: 'building' },
  { ja: 'レントロール', en: 'rentroll' },
  { ja: '収支管理', en: 'incomeAndExpenseManagement' },
  { ja: '保守点検', en: 'maintenanceAndInspection' },
  { ja: '入居者情報', en: 'tenantInformation' },
];

const makeUrl = (en: string) => `/propertys/details/${en}`;

export const SideNaviList = () => (
  <List component='nav' sx={{ minWidth: 260 }}>
    {navItems.map((item) => (
      <div key={item.en}>
        <ListItem disablePadding>
          <ListItemButton component='a' href={makeUrl(item.en)}>
            <ListItemText primary={item.ja} />
          </ListItemButton>
        </ListItem>
        <Divider />
      </div>
    ))}
  </List>
);
