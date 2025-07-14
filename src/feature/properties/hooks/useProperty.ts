import { useCallback } from 'react';
import { propertyService } from '@/feature/properties/services/propertyService';
import { usePropertyStore } from '@/feature/properties/stores/usePropertyStore';
import type { Property, PropertyRegistrationFormData } from '@/feature/properties/types/property';

export function useProperty() {
  const {
    properties,
    filteredProperties,
    selectedProperty,
    isLoading,
    error,
    isSubmitting,
    setProperties,
    setFilteredProperties,
    setSelectedProperty,
    setLoading,
    setError,
    setSubmitting,
  } = usePropertyStore();

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Add delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 800));

      const data = await propertyService.getProperties();
      setProperties(data);
      setFilteredProperties(data);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'API接続に失敗しました';
      setError(errorMessage);
      setProperties([]);
      setFilteredProperties([]);
    } finally {
      setLoading(false);
    }
  }, [setProperties, setFilteredProperties, setLoading, setError]);

  const searchProperties = useCallback(
    async (query: string) => {
      const filtered = await propertyService.searchProperties(query, properties);
      setFilteredProperties(filtered);
    },
    [properties, setFilteredProperties]
  );

  const registerProperty = useCallback(
    async (formData: PropertyRegistrationFormData) => {
      setSubmitting(true);
      setError(null);

      try {
        const registeredProperty = await propertyService.registerProperty(formData);
        const updatedProperties = [...properties, registeredProperty];
        setProperties(updatedProperties);

        const currentFiltered = [...filteredProperties, registeredProperty];
        setFilteredProperties(currentFiltered);

        return registeredProperty;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '物件登録に失敗しました';
        setError(errorMessage);
        throw error;
      } finally {
        setSubmitting(false);
      }
    },
    [properties, filteredProperties, setProperties, setFilteredProperties, setSubmitting, setError]
  );

  const selectProperty = useCallback(
    (property: Property | null) => {
      setSelectedProperty(property);
    },
    [setSelectedProperty]
  );

  return {
    // State
    properties: filteredProperties,
    selectedProperty,
    isLoading,
    error,
    isSubmitting,

    // Actions
    fetchProperties,
    searchProperties,
    registerProperty,
    selectProperty,
  };
}
