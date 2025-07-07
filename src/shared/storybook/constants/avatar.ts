import type { AvatarProps } from '@mui/material/Avatar';
import type { AvatarGroupProps } from '@mui/material/AvatarGroup';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type Size = {
  sizes: string;
  width: number;
  height: number;
  iconSize: number;
  fontSize: string;
};
export type Type = 'Text' | 'Icon' | 'Image';
export type Badge = boolean;

export const badge: Badge[] = [false, true];
export const variant: AvatarProps['variant'][] = ['circular', 'rounded', 'square'];
export const size: Size[] = [
  {
    sizes: '40px',
    width: 40,
    height: 40,
    iconSize: 24,
    fontSize: '1.25rem',
  },
  {
    sizes: '32px',
    width: 32,
    height: 32,
    iconSize: 24,
    fontSize: '1.25rem',
  },
  {
    sizes: '24px',
    width: 24,
    height: 24,
    iconSize: 20,
    fontSize: '0.75rem',
  },
  {
    sizes: '18px',
    width: 18,
    height: 18,
    iconSize: 18,
    fontSize: '0.625rem',
  },
];
export const type: Type[] = ['Text', 'Icon', 'Image'];

export type AvatarExtendedProps = AvatarProps & {
  badge: Badge;
  variant: AvatarProps['variant'];
  type: Type;
  size: Size;
};

export const xAxis: XAxis<{
  badge: Badge;
  variant: AvatarProps['variant'];
}> = badge.map((b) => variant.map((v) => ({ badge: b, variant: v })));

export const yAxis: YAxis<{
  type: Type;
  size: Size;
}> = type.map((t) => size.map((s) => ({ type: t, size: s })));

export const componentSet = createComponentSet(xAxis, yAxis);

export type Count = number;

export type AvatarGroupExtendedProps = AvatarGroupProps & {
  count: Count;
  size: Size;
};

export const count: Count[] = [2, 3, 4, 5];

export const spacing: AvatarGroupProps['spacing'][] = ['medium', 'small', 4.5];

export const avatarGroupXAxis: XAxis<{
  count: number;
}> = count.map((c) => [
  {
    count: c,
    type: 'Icon',
  },
]);

export const avatarGroupYAxis: YAxis<{
  size: Size;
  spacing: AvatarGroupProps['spacing'];
}> = size.map((s) => spacing.map((sp) => ({ size: s, spacing: sp })));

export const avatarGroupComponentSet = createComponentSet(avatarGroupXAxis, avatarGroupYAxis);
