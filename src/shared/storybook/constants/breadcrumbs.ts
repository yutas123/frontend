import type { BreadcrumbsProps } from '@mui/material/Breadcrumbs';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

type ItemType = 'text' | 'icon';

export const maxItems: BreadcrumbsProps['maxItems'][] = [undefined, 2];
export const hasIcon: boolean[] = [true, false];
export const itemType: ItemType[] = ['text', 'icon'];
export type BreadcrumbsExtraProps = BreadcrumbsProps & {
  hasIcon: boolean;
};
export const xAxis: XAxis<{
  maxItems: BreadcrumbsProps['maxItems'];
}> = maxItems.map((m) => [{ maxItems: m }]);

export const yAxis: YAxis<{
  hasIcon: boolean;
  itemType: ItemType;
}> = hasIcon.map((icon) => itemType.map((type) => ({ hasIcon: icon, itemType: type })));

export const componentSet = createComponentSet(xAxis, yAxis);
