import type z from 'zod';
import type { propertyRegistrationSchema } from '@/feature/property/types/schema';

export interface Property {
  id: string;
  name: string; // 物件名
  projectName: string; // プロジェクト名
  primaryUse: string; // 主要用途
  location: string; // 所在地
  personInCharge: string; // 担当者名
  informationSource: string; // 情報入手ルート
  status: 'pending' | 'reviewing' | 'approved' | 'rejected' | 'sold'; // ステータス
  studyStartDate: string; // 検討開始日
  negotiationPeriod: string; // 交渉期間
  purchaseDate: string; // 購入日
  dropReason: string; // ドロップ理由
  inspectionIssues: string; // 定期点検指摘事項
  missingDocuments: string; // 不足書類
}

export interface PropertyFilter {
  searchQuery?: string;
  primaryUses?: string[];
  informationSources?: string[];
  statuses?: Property['status'][];
  dropReasons?: string[];
  studyStartDateFrom?: string;
  studyStartDateTo?: string;
  purchaseDateFrom?: string;
  purchaseDateTo?: string;
  otherItems?: string;
  tags?: string[];
}

export interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  onApplyFilter: (filter: PropertyFilter) => void;
  onClearFilter: () => void;
  currentFilter: PropertyFilter;
}

export interface PropertyTableColumn {
  id: keyof Property;
  label: string;
  minWidth?: number;
  sortable?: boolean;
  format?: (value: string) => React.ReactNode;
  renderCell?: (row: Property) => React.ReactNode;
}

export interface PropertyTableProps {
  properties: Property[];
  onPropertyClick?: (property: Property) => void;
  onSort?: (column: keyof Property, direction: 'asc' | 'desc') => void;
  currentPage?: number;
  totalCount?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  sortColumn?: keyof Property;
  sortDirection?: 'asc' | 'desc';
  onFilterChange?: (filter: PropertyFilter) => void;
  onPersonInChargeChange?: (propertyId: string, newPersonInCharge: string) => void;
  onInformationSourceChange?: (propertyId: string, newInformationSource: string) => void;
  onStatusChange?: (propertyId: string, newStatus: Property['status']) => void;
  onDropReasonChange?: (propertyId: string, newDropReason: string) => void;
}

export interface PropertyPagination {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  totalPages: number;
}

export interface RegisteredProperty extends Property {
  status: 'pending' | 'approved' | 'rejected';
}

// Service Layer Types
export interface PropertyServiceInterface {
  getProperties(): Promise<Property[]>;
  searchProperties(query: string, properties: Property[]): Promise<Property[]>;
  registerProperty(formData: PropertyRegistrationFormData): Promise<RegisteredProperty>;
}

// Hook Return Types
export interface UsePropertyReturn {
  properties: Property[];
  selectedProperty: Property | null;
  isLoading: boolean;
  error: string | null;
  isSubmitting: boolean;
  fetchProperties: () => Promise<void>;
  searchProperties: (query: string) => Promise<void>;
  registerProperty: (formData: PropertyRegistrationFormData) => Promise<RegisteredProperty>;
  selectProperty: (property: Property | null) => void;
}

export interface UsePropertyDialogReturn {
  isOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
  toggleDialog: () => void;
}

export interface UsePropertySearchReturn {
  searchQuery: string;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => string;
  clearSearch: () => void;
}

export type PropertyRegistrationFormData = z.infer<typeof propertyRegistrationSchema>;
