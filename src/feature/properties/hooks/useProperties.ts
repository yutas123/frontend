import { useCallback } from 'react';
import type { Properties, PropertiesRegistrationFormData } from '@/feature/properties/types/properties';
import { propertyService } from '../services/propertiesService';
import { usePropertiesStore } from '../stores/usePropertiesStore';

export function useProperties() {
  const {
    properties,
    filteredProperties,
    selectedProperties,
    isLoading,
    error,
    isSubmitting,
    setProperties,
    setFilteredProperties,
    setSelectedProperties,
    setLoading,
    setError,
    setSubmitting,
  } = usePropertiesStore();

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

  const registerProperties = useCallback(
    async (formData: PropertiesRegistrationFormData) => {
      setSubmitting(true);
      setError(null);

      try {
        const registeredProperties = await propertyService.registerProperties(formData);
        const updatedProperties = [...properties, registeredProperties];
        setProperties(updatedProperties);

        const currentFiltered = [...filteredProperties, registeredProperties];
        setFilteredProperties(currentFiltered);

        return registeredProperties;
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

  const selectProperties = useCallback(
    (property: Properties | null) => {
      setSelectedProperties(property);
    },
    [setSelectedProperties]
  );

  return {
    // State
    properties: filteredProperties,
    selectedProperties,
    isLoading,
    error,
    isSubmitting,

    // Actions
    fetchProperties,
    searchProperties,
    registerProperties,
    selectProperties,
  };
}
