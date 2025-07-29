import { useAuthStore } from '@/modules/auth/stores';
import type { AuthHeaderName, GeneratedHeaderType } from '@/shared/libs/api/types/api';

/**
 * 認証ヘッダー生成システム
 *
 * 使用方法：
 * params: {
 *   path: { id },
 *   ...header('x-tenant-id', 'x-user-id', 'x-actor-type', 'x-actor-oid'),
 * }
 *
 * 戻り値：
 * {
 *   header: {
 *     'x-tenant-id': '実際のテナントID',
 *     'x-user-id': '実際のユーザーID',
 *     'x-actor-type': '実際のアクター種別',
 *     'x-actor-oid': '実際のアクターOID'
 *   }
 * }
 */
export function header(...headerNames: AuthHeaderName[]): { header: GeneratedHeaderType } {
  const authState = useAuthStore.getState();
  const user = authState.user;
  if (!user) throw new Error('User not found');
  const xUserId = user.id;
  const xTenantId = user.tenantId;
  const xActorType = user.actorType;
  const xActorOid = user.actorOid;

  // 必須フィールドのデフォルト値を設定
  const result: GeneratedHeaderType = {
    'x-user-id': xUserId,
    'x-tenant-id': xTenantId,
  };

  // 要求されたヘッダーのみ設定
  for (const headerName of headerNames) {
    if (headerName in result) {
      switch (headerName) {
        case 'x-tenant-id':
          result['x-tenant-id'] = xTenantId;
          break;
        case 'x-user-id':
          result['x-user-id'] = xUserId;
          break;
        case 'x-actor-type':
          result['x-actor-type'] = xActorType;
          break;
        case 'x-actor-oid':
          result['x-actor-oid'] = xActorOid;
          break;
      }
    }
  }

  return {
    header: result,
  };
}
