import type { Middleware } from 'openapi-fetch';
import { useAuthStore } from '@/modules/auth/stores';

/**
 * 認証ミドルウェア - OpenAPI仕様に基づく必要なヘッダーを自動追加
 *
 * このミドルウェアは全てのAPI呼び出しに以下のヘッダーを自動的に追加します：
 * - x-tenant-id: テナントID（必須）
 * - x-user-id: ユーザーID（必須）
 * - x-actor-type: アクター種別（オプション、デフォルト: 'user'）
 * - x-actor-oid: アクターOID（オプション）
 *
 * AuthStoreから動的に値を取得し、値が存在しない場合はfallback値を使用します。
 * API呼び出し側では空文字列でヘッダーを指定し、このミドルウェアが実際の値を設定します。
 */
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    try {
      const authState = useAuthStore.getState();
      const user = authState.user;

      // 必須ヘッダー（fallback値付き）
      request.headers.set('x-tenant-id', user?.tenantId || 'dummy-tenant-id');
      request.headers.set('x-user-id', user?.id || 'dummy-user-id');

      // オプショナルヘッダー（デフォルト値付き）
      request.headers.set('x-actor-type', user?.actorType || 'user');
      request.headers.set('x-actor-oid', user?.actorOid || 'dummy-user-oid');
    } catch (error) {
      console.error('Error setting authentication headers:', error);

      // エラー時のfallback値を設定
      request.headers.set('x-tenant-id', 'dummy-tenant-id');
      request.headers.set('x-user-id', 'dummy-user-id');
      request.headers.set('x-actor-type', 'user');
      request.headers.set('x-actor-oid', 'dummy-user-oid');
    }

    return request;
  },
};

export default authMiddleware;
