import type { MonthKey, OperatingApiResponse } from '../../types';

const months: MonthKey[] = [
  '2025-04',
  '2025-05',
  '2025-06',
  '2025-07',
  '2025-08',
  '2025-09',
  '2025-10',
  '2025-11',
  '2025-12',
  '2026-01',
  '2026-02',
  '2026-03',
];

const makeValues = (amt: number) => Object.fromEntries(months.map((m) => [m, amt])) as Record<MonthKey, number>;

export const operatingApiDummy: OperatingApiResponse = {
  months,
  data: [
    { id: '1', category: '収入', subCategory: '賃料', values: makeValues(2000) },
    { id: '2', category: '収入', subCategory: '共益費', values: makeValues(300) },
    { id: '3', category: '収入', subCategory: '駐車場', values: makeValues(500) },
    { id: '4', category: '収入', subCategory: '看板等使用料', values: makeValues(150) },
    { id: '5', category: '収入', subCategory: '水光熱費', values: makeValues(200) },
    { id: '6', category: '収入', subCategory: 'その他', values: makeValues(100) },

    { id: '7', category: '支出', subCategory: '委託管理費', values: makeValues(1000) },
    { id: '8', category: '支出', subCategory: '設備保守費', values: makeValues(200) },
    { id: '9', category: '支出', subCategory: '清掃費', values: makeValues(300) },
    { id: '10', category: '支出', subCategory: '水光熱費', values: makeValues(150) },
    { id: '11', category: '支出', subCategory: '修繕費', values: makeValues(100) },
    { id: '12', category: '支出', subCategory: '保険料', values: makeValues(50) },
  ],
};
