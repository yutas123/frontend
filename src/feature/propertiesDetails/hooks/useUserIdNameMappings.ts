import { useCallback, useEffect, useState } from 'react';
import { getUserIdNameMappings } from '../services';

export interface UserOption {
  value: string;
  label: string;
}

/**
 * ユーザーのID-名前を取得する関数
 * @returns ユーザー選択肢・ローディング・エラー・リフレッシュ関数
 */
export const useUserIdNameMappings = () => {
  const [userOptions, setUserOptions] = useState<UserOption[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * ユーザー一覧取得処理
   */
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
  
    try {
      const response = await getUserIdNameMappings();
      const options = response.data.map((user: { id: string; name: string }) => ({
        value: user.id,
        label: user.name,
      }));
      setUserOptions(options);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'ユーザー一覧の取得に失敗しました';
      setError(message);
      console.error('ユーザー一覧取得失敗:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);  

  // 初回取得
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    userOptions,
    isLoading,
    error,
    refetch: fetchUsers,
  };
};
