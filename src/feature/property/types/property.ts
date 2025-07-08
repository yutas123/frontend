import type z from 'zod';
import type { propertyRegistrationSchema } from '@/feature/property/types/schema';

export interface Property {
  label: string;
  value: string;
}

export interface PropertyFilter {
  searchQuery?: string;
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
