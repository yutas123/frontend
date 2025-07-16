import type { Middleware } from 'openapi-fetch';
import { useAuthStore } from '@/modules/auth/stores';

/**
 * 認証ミドルウェア - OpenAPI仕様に基づく必要なヘッダーを追加
 * AuthStoreとTenantモジュールから動的に認証情報を取得
 */
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    try {
      const authState = useAuthStore.getState();
      const user = authState.user;

      if (user?.tenantId) {
        request.headers.set('x-tenant-id', user.tenantId);
      }
      if (user?.actorType) {
        request.headers.set('x-actor-type', user.actorType);
      }
      if (user?.actorOid) {
        request.headers.set('x-actor-oid', user.actorOid);
      }
    } catch (error) {
      console.error('Error setting authentication headers:', error);
      throw error;
    }

    return request;
  },
};

export default authMiddleware;
