export type Axis<T> = readonly (readonly T[])[];
export type XAxis<T> = Axis<T>;
export type YAxis<T> = Axis<T>;
/**
 * 2軸（X軸・Y軸）の組み合わせからマトリックスデータを生成するユーティリティ関数。
 *
 * @template X X軸の型（例: バリアントや色など）
 * @template Y Y軸の型（例: 状態やサイズなど）
 * @param {Axis<X>} xAxis X軸の配列（例: 色やバリアントの配列）
 * @param {Axis<Y>} yAxis Y軸の配列（例: 状態やサイズの配列）
 * @returns 組み合わせマトリックスと軸情報
 *
 * @example
 * ```ts
 * const xAxis: XAxis<{
 *   color: ButtonProps['color'];
 *   variant: ButtonProps['variant'];
 * }> = color.map(c => variant.map(v => ({ color: c, variant: v })));
 *
 * const yAxis: YAxis<{
 * size: ButtonProps['size'];
 * disabled: ButtonProps['disabled'];
 * }> = size.map(s => disabled.map(d => ({ size: s, disabled: d })));
 *
 * const componentSet = createComponentSet(xAxis, yAxis);
 * ```
 */
export function createComponentSet<X, Y>(xAxis: Axis<X>, yAxis: Axis<Y>) {
  type Cell = X & Y;
  const flatX = xAxis.flat();
  const matrix: readonly Cell[][] = yAxis.flat().map((y) => flatX.map((x) => ({ ...x, ...y })));

  return { xAxis, yAxis, matrix } as const;
}
