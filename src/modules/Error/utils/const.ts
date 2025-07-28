import type { ErrorInfo, StatusCodes } from '@/modules/Error/types/error';

// TODO: 定数レポジトリを使用
export const errorMap: Record<StatusCodes, ErrorInfo> = {
  404: {
    description: '現在〇〇〇〇〇〇のため、アクセスができません。\n申し訳ありません',
  },
  500: {
    description: '予期しないエラーが発生しました。',
  },
};
