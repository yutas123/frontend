
/**
 * 自動生成のAPIエンドポイント配置とMockデータマッピング
 * 手動編集禁止、npm run generate:data で再生成してください
 * 更新日: 2025/07/22
 */

export const API_ENDPOINTS = [
  {
    "method": "GET",
    "path": "/api/v1/health"
  },
  {
    "method": "GET",
    "path": "/api/v1/properties/{id}"
  },
  {
    "method": "PATCH",
    "path": "/api/v1/properties/{id}"
  },
  {
    "method": "DELETE",
    "path": "/api/v1/properties/{id}"
  },
  {
    "method": "POST",
    "path": "/api/v1/properties"
  },
  {
    "method": "POST",
    "path": "/api/v1/analyses/import/{propertyId}"
  },
  {
    "method": "PUT",
    "path": "/api/v1/documents/{documentId}/rename"
  },
  {
    "method": "PUT",
    "path": "/api/v1/documents/renameFolder"
  },
  {
    "method": "GET",
    "path": "/api/v1/qs/searchProperties"
  },
  {
    "method": "POST",
    "path": "/api/v1/qs/publishUploadUrl"
  },
  {
    "method": "GET",
    "path": "/api/v1/qs/searchDocuments"
  },
  {
    "method": "GET",
    "path": "/api/v1/users"
  },
  {
    "method": "GET",
    "path": "/api/v1/users/id-name-mappings"
  }
] as const;

export type ApiEndpoint = typeof API_ENDPOINTS[number];

// 静的にすべてのmockデータをインポート - webpackの動的require警告を回避
export const MOCK_DATA_MAP: Record<string, any> = {
  'GET:/api/v1/health': (() => {
    try { return require('../../../../../__mock__/api/v1/health/get.json'); } catch { return null; }
  })(),
  'GET:/api/v1/properties/{id}': (() => {
    try { return require('../../../../../__mock__/api/v1/properties/{id}/get.json'); } catch { return null; }
  })(),
  'PATCH:/api/v1/properties/{id}': (() => {
    try { return require('../../../../../__mock__/api/v1/properties/{id}/patch.json'); } catch { return null; }
  })(),
  'DELETE:/api/v1/properties/{id}': (() => {
    try { return require('../../../../../__mock__/api/v1/properties/{id}/delete.json'); } catch { return null; }
  })(),
  'POST:/api/v1/properties': (() => {
    try { return require('../../../../../__mock__/api/v1/properties/post.json'); } catch { return null; }
  })(),
  'POST:/api/v1/analyses/import/{propertyId}': (() => {
    try { return require('../../../../../__mock__/api/v1/analyses/import/{propertyId}/post.json'); } catch { return null; }
  })(),
  'PUT:/api/v1/documents/{documentId}/rename': (() => {
    try { return require('../../../../../__mock__/api/v1/documents/{documentId}/rename/put.json'); } catch { return null; }
  })(),
  // 'PUT:/api/v1/documents/renameFolder': null, // Mock file not found,
  'GET:/api/v1/qs/searchProperties': (() => {
    try { return require('../../../../../__mock__/api/v1/qs/searchProperties/get.json'); } catch { return null; }
  })(),
  'POST:/api/v1/qs/publishUploadUrl': (() => {
    try { return require('../../../../../__mock__/api/v1/qs/publishUploadUrl/post.json'); } catch { return null; }
  })(),
  'GET:/api/v1/qs/searchDocuments': (() => {
    try { return require('../../../../../__mock__/api/v1/qs/searchDocuments/get.json'); } catch { return null; }
  })(),
  'GET:/api/v1/users': (() => {
    try { return require('../../../../../__mock__/api/v1/users/get.json'); } catch { return null; }
  })(),
  'GET:/api/v1/users/id-name-mappings': (() => {
    try { return require('../../../../../__mock__/api/v1/users/id-name-mappings/get.json'); } catch { return null; }
  })()
};

// null値を除外
export const CLEAN_MOCK_DATA = Object.fromEntries(
  Object.entries(MOCK_DATA_MAP).filter(([, value]) => value !== null)
);

console.log(`[Mock Data] 静的に読み込まれた ${Object.keys(CLEAN_MOCK_DATA).length} 個のmockエンドポイント`);
