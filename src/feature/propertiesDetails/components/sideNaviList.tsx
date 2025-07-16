'use client';

import { Divider, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

type NavItem = { ja: string; en: string };

const navItems: NavItem[] = [
  { ja: '物件情報(土地)', en: 'land' },
  { ja: '物件情報(建物)', en: 'building' },
  { ja: 'レントロール', en: 'rent-roll' },
  { ja: '収支管理', en: 'operating-statement' },
  { ja: '保守点検', en: 'maintenance-inspection' },
  { ja: '入居者情報', en: 'tenant-information' },
];

export default function SideNaviList() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const propertyId = searchParams.get('property_id') || '';

  // TODO: propertyId not found 処理
  useEffect(() => {
    if (!propertyId) {
      router.replace('/404');
    }
  }, [propertyId, router]);

  const generateUrl = (en: string, propertyId: string) => `/properties/details/${en}/?property_id=${propertyId}`;

  return (
    <List component='nav' sx={{ minWidth: 260 }}>
      {navItems.map((item) => (
        <div key={item.en}>
          <ListItem disablePadding>
            <ListItemButton component='a' href={generateUrl(item.en, propertyId)}>
              <ListItemText primary={item.ja} />
            </ListItemButton>
          </ListItem>
          <Divider />
        </div>
      ))}
    </List>
  );
}
