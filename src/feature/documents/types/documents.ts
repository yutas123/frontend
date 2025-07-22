import type { components, operations } from '@/shared/libs/api/types/schema';

export interface DocumentRow {
  id: string;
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
export type SearchDocumentsResponse = components['schemas']['SearchDocumentsResponseDto'];
export type DocumentItemResponse = components['schemas']['DocumentItemResponse'];

// APIクエリ型
export type SearchDocumentsQuery = operations['DocumentController_searchDocuments']['parameters']['query'];
