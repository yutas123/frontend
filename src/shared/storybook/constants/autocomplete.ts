import type { Chip } from '@mui/material';
import type { AutocompleteProps } from '@mui/material/Autocomplete';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

// MuiAutocompletePropsのジェネリクスを定義
export interface Value {
  label: string;
  value: number;
}
export type Multiple = boolean | undefined;
export type DisableClearable = boolean | undefined;
export type FreeSolo = boolean | undefined;
/**
 * MuiAutocompletePropsを定義
 * @template Value 選択肢の型
 * @template Multiple 複数選択可能かどうか
 * @template DisableClearable クリアボタンを表示するかどうか
 * @template FreeSolo 自由入力可能かどうか
 * @template ChipComponent チップコンポーネントの型
 */
export type MuiAutocompleteProps = AutocompleteProps<Value, Multiple, DisableClearable, FreeSolo, typeof Chip>;
// MuiAutocompletePropsのジェネリクスを使用して、DefaultOpenTypeとMultipleTypeを定義
export type DefaultOpenType = MuiAutocompleteProps['open'];
export type MultipleType = MuiAutocompleteProps['multiple'];

// DefaultOpenTypeとMultipleTypeを使用して、defaultOpenとmultipleを定義
const defaultOpen: DefaultOpenType[] = [false, true];
const multiple: MultipleType[] = [false, true];

export const options: Value[] = Array.from({ length: 3 }, (_, i) => ({
  label: `Menu Item${i + 1}`,
  value: i + 1,
}));

export const getDefaultValue = (isMultiple: boolean): Value | Value[] => {
  if (isMultiple) {
    return [options[0], options[1], options[2]];
  } else {
    return options[0];
  }
};

export const xAxis: XAxis<{
  defaultOpen: DefaultOpenType;
}> = defaultOpen.map((o) => [{ defaultOpen: o }]);

export const yAxis: YAxis<{
  multiple: MultipleType;
  value: Value | Value[];
}> = multiple.map((m) => [
  {
    multiple: m,
    value: getDefaultValue(!!m),
  },
]);

export const componentSet = createComponentSet(xAxis, yAxis);
