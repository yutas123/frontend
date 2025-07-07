import type { Meta } from '@storybook/nextjs-vite';

/**
 * optionsオブジェクトからStorybookのargTypesを自動生成するユーティリティ関数。
 * 型安全性を確保するため、コンポーネントのMeta型を指定して実際のプロパティのみを受け入れます。
 *
 * @template M - Storybook MetaのGeneric型（例：Meta<typeof Button>）
 * @param {Partial<Record<keyof NonNullable<M['argTypes']>, any[] | { options: any[]; type?: string }>>} options
 *        各プロパティの選択肢や型情報を持つオブジェクト。
 *        コンポーネントに実際に存在するプロパティのみが許可されます。
 * @param {Record<string, any>} [defaults] 各プロパティのデフォルト値（省略可）
 * @returns {Record<string, any>} StorybookのargTypes形式のオブジェクト
 *
 * @example
 * ```ts
 * import { Button } from '@mui/material';
 * import type { Meta } from '@storybook/nextjs-vite';
 *
 * // 型安全：Buttonコンポーネントの実際のpropsのみ許可
 * const argTypes = argTypesFromOptions<Meta<typeof Button>>({
 *   color: ['primary', 'secondary', 'inherit'],
 *   size: ['small', 'medium', 'large'],
 *   disabled: [true, false],
 *   variant: ['text', 'outlined', 'contained'],
 *   // color2: ['red'] // TypeScriptエラー：Buttonに存在しないプロパティ
 * });
 *
 * // StorybookのMetaで利用
 * const meta: Meta<typeof Button> = {
 *   title: 'Components/Button',
 *   component: Button,
 *   argTypes,
 *   // ...
 * };
 * ```
 *
 * @example
 * ```ts
 * // カスタムオプション設定と型指定の例
 * const argTypes = argTypesFromOptions<Meta<typeof IconButton>>({
 *   color: {
 *     options: ['primary', 'secondary', 'default'],
 *     type: 'select'
 *   },
 *   size: ['small', 'medium', 'large'],
 *   disabled: [true, false]
 * }, {
 *   color: 'primary',
 *   size: 'medium',
 *   disabled: false
 * });
 * ```
 */
export function argTypesFromOptions<M extends Meta<any> = Meta<any>>(
  options: Partial<Record<keyof NonNullable<M['argTypes']>, any[] | { options: any[]; type?: string }>>,
  defaults?: Record<string, any>
): Record<string, any> {
  const result: Record<string, any> = {};
  for (const key in options) {
    const opt = options[key];
    if (Array.isArray(opt)) {
      result[key] = {
        control: {
          type: (typeof opt[0] === 'boolean' ? 'boolean' : 'select') as any,
        },
        options: opt,
        defaultValue: {
          summary: defaults?.[key] || opt[0],
        },
      };
    } else if (typeof opt === 'object' && opt.options) {
      result[key] = {
        control: {
          type: (opt.type || (typeof opt.options[0] === 'boolean' ? 'boolean' : 'select')) as any,
        },
        options: opt.options,
        defaultValue: {
          summary: defaults?.[key] || opt.options[0],
        },
      };
    }
  }
  return result;
}
