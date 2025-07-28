import type { ErrorInfo, StatusCodes } from '@/modules/Error/types/error';

const errrorMap: Record<StatusCodes, ErrorInfo> = {
  '404': {
    description: 'お探しのページが見つかりません。',
  },
  '500': {
    description: 'サーバーエラーが発生しました。',
  },
};

export const errorMap = errrorMap;
export const errorStatus = Object.keys(errrorMap);
