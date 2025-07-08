import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

// View Type の定義
export const viewTypes = [
  'Date',
  'Date Dynamic Data',
  'Date Outside Current',
  'Date Week Number',
  'Month',
  'Year',
] as const;

export type ViewType = (typeof viewTypes)[number];

// Header の設定
export const headerOptions = [true, false] as const;

// Footer の設定
export const footerOptions = [true, false] as const;

// X軸: Header設定（2パターン）
export const xAxis: XAxis<{
  hasHeader: boolean;
}> = headerOptions.map((hasHeader) => [{ hasHeader }]);

// Y軸: Footer × View Type の組み合わせ（12パターン）
export const yAxis: YAxis<{
  hasFooter: boolean;
  viewType: ViewType;
}> = footerOptions.flatMap((hasFooter) => viewTypes.map((viewType) => [{ hasFooter, viewType }]));

export const componentSet = createComponentSet(xAxis, yAxis);
