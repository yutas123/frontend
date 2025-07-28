import type { ErrorInfo, StatusCodes } from '@/modules/Error/types/error';

export const errorMap: Record<StatusCodes, ErrorInfo> = {
  '404': {
    description: 'お探しのページが見つかりません。',
  },
  '500': {
    description: 'サーバーエラーが発生しました。',
  },
};

export const errorStatus = Object.keys(errorMap);
