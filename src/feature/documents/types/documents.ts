export interface DocumentRow {
  id: string;
  type: 'file' | 'folder';
  name: string;
  filePath: string;
  createdAt: string;
  updatedAt: string;
  updatedBy: { id: string; name: string };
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
