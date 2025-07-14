import type z from 'zod';
import type { propertyRegistrationSchema } from '@/feature/properties/types/schema';

export interface Properties {
  label: string;
  value: string;
}

export interface PropertiesFilter {
  searchQuery?: string;
}

export interface RegisteredProperties extends Properties {
  status: 'pending' | 'approved' | 'rejected';
}

// Service Layer Types
export interface PropertiesServiceInterface {
  getProperties(): Promise<Properties[]>;
  searchProperties(query: string, properties: Properties[]): Promise<Properties[]>;
  registerProperties(formData: PropertiesRegistrationFormData): Promise<RegisteredProperties>;
}

// Hook Return Types
export interface UsePropertiesReturn {
  properties: Properties[];
  selectedProperties: Properties | null;
  isLoading: boolean;
  error: string | null;
  isSubmitting: boolean;
  fetchProperties: () => Promise<void>;
  searchProperties: (query: string) => Promise<void>;
  registerProperties: (formData: PropertiesRegistrationFormData) => Promise<RegisteredProperties>;
  selectProperties: (property: Properties | null) => void;
}

export interface UsePropertiesDialogReturn {
  isOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
  toggleDialog: () => void;
}

export interface UsePropertiesSearchReturn {
  searchQuery: string;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => string;
  clearSearch: () => void;
}

export type PropertiesRegistrationFormData = z.infer<typeof propertyRegistrationSchema>;
