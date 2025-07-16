import { z } from 'zod';

export const addPropertySchema = z.object({
  propertyName: z
    .string()
    .min(1, '物件名は必須です')
    .refine((value) => value !== '三井物産ダミー駅前ファーストビルディング', {
      message: '既に登録済みの物件名です',
    }),
  personInCharge: z.string().optional(),
  informationSourceRoute: z.string().optional(),
});

export type AddPropertyFormData = z.infer<typeof addPropertySchema>;
