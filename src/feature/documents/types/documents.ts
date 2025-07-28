import type { components, operations } from '@/shared/libs/api/types/schema';

export interface DocumentRow {
  id: string;
  fileId: string;
  type: 'file' | 'folder';
  name: string;
  filePath: string;
  createdAt: string;
  updatedAt: string;
  updatedById: string;
  updatedByName: string;
}

export interface SearchDocumentsParams {
  propertyId: string;
  otherItems?: string[];
  currentDirectory?: string;
  updatedAtFrom?: string;
  updatedAtTo?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
  updatedBy?: string[];
}

// APIレスポンス型
export type SearchDocumentsResponse = components['schemas']['SearchDocumentsResponse'];
export type DocumentItemResponse = components['schemas']['DocumentItem'];

// APIクエリ型
export type SearchDocumentsQuery = operations['QueryController_searchDocuments']['parameters']['query'];
