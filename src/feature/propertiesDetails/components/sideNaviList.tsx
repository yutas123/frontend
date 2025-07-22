'use client';

import { Divider, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { usePathname } from 'next/navigation';
import { usePropertyId } from '@/feature/properties';
import useBasePath from '@/shared/utils/hooks/useBasePath';

type NavItem = { ja: string; en: string };

const navItems: NavItem[] = [
  { ja: '物件情報(土地)', en: 'land' },
  { ja: '物件情報(建物)', en: 'building' },
  { ja: 'レントロール', en: 'rent-roll' },
  { ja: '収支管理', en: 'operating-statement' },
  { ja: '保守点検', en: 'maintenance-inspection' },
];

export default function SideNaviList() {
  // const _searchParams = useSearchParams();
  const bathPath = useBasePath();
  const pathname = usePathname();
  //cons_searchParamsseRouter();
  //const propertyId = searchParams.get('property_id') || '';

  //仮
  // const propertyId = '1';
  const { propertyId } = usePropertyId();
  // TODO: propertyId not found 処理
  // useEffect(() => {
  //   if (!propertyId) {
  //     router.replace('/404');
  //   }
  // }, [propertyId, router]);

  const generateUrl = (en: string, propertyId: string) =>
    `${bathPath}/properties/details/${en}/?property_id=${propertyId}`;

  const isSelected = (en: string) => pathname.includes(en);

  return (
    <List component='aside' sx={{ minWidth: 260 }}>
      {navItems.map((item) => (
        <div key={item.en}>
          <ListItem disablePadding>
            <ListItemButton component='a' href={generateUrl(item.en, propertyId || '')} selected={isSelected(item.en)}>
              <ListItemText primary={item.ja} />
            </ListItemButton>
          </ListItem>
          <Divider />
        </div>
      ))}
    </List>
  );
}
