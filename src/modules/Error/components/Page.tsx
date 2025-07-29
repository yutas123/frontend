'use client';
import { HttpError } from '@/modules/Error/components';

export interface ErrorProps {
  errorCode: string;
  reset: () => void;
}

/**
 * 汎用エラーコンポーネント
 * エラーコードが数値の場合はHttpErrorを使用し、そうでない場合は従来の表示を維持
 */
const ErrorPage: React.FC<ErrorProps> = ({ errorCode, reset }) => {
  // エラーコードが数値（HTTPステータスコード）かどうかを判定
  const statusCode = parseInt(errorCode, 10);

  if (!Number.isNaN(statusCode) && statusCode >= 400 && statusCode <= 599) {
    return <HttpError statusCode={statusCode} reset={reset} />;
  }

  // 従来のエラー表示（カスタムエラーコード用）
  return <HttpError statusCode={500} reset={reset} />;
};

export default ErrorPage;
