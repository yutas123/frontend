/**
 * 認証ヘッダー関連の型定義
 * Schema.ts で生成されない型の補足を行う
 */
export type AuthHeaderName = 'x-tenant-id' | 'x-user-id' | 'x-actor-type' | 'x-actor-oid';
export type ActorType = 'user' | 'staff' | 'batch';

export type GeneratedHeaderType = {
  'x-actor-type'?: ActorType;
  'x-actor-oid'?: string;
  'x-user-id': string;
  'x-tenant-id': string;
};
