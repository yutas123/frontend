import z from 'zod';

export const INFORMATION_ROUTES = [
  { value: 'direct', label: '直接入力' },
  { value: 'import', label: 'インポート' },
  { value: 'api', label: 'API連携' },
] as const;

export const propertyRegistrationSchema = z.object({
  propertyName: z.string().min(1, '物件名を入力してください').max(100, '物件名は100文字以内で入力してください'),

  personInCharge: z.string().max(10, '担当者名は10文字以内で入力してください'),

  informationRoute: z.enum(['direct', 'import', 'api'], {
    errorMap: () => ({ message: '情報入力ルートを選択してください' }),
  }),
});
