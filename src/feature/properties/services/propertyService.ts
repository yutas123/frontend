import { v4 as uuidv4 } from 'uuid';
import type { Property, PropertyRegistrationFormData, RegisteredProperty } from '@/feature/property/types/property';
import { client } from '@/shared/libs/api';

export class PropertyService {
  async getProperties(): Promise<Property[]> {
    try {
      const { data, error } = await client.GET('/properties');

      if (data && !error) {
        return data;
      } else {
        return [];
      }
    } catch (error) {
      console.error('Failed to fetch properties:', error);
      return [];
    }
  }

  async searchProperties(query: string, properties: Property[]): Promise<Property[]> {
    if (!query) return properties.filter((property) => property != null);

    const searchQuery = query.toLowerCase();
    return properties.filter((property) => {
      if (!property || typeof property !== 'object') {
        return false;
      }

      if (!property.label || !property.value) {
        return false;
      }

      const searchText = `${property.label} ${property.value}`.toLowerCase();
      return searchText.includes(searchQuery);
    });
  }

  async registerProperty(formData: PropertyRegistrationFormData): Promise<RegisteredProperty> {
    // Mock implementation - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          value: uuidv4(),
          label: formData.propertyName,
          status: 'pending',
        });
      }, 1000);
    });
  }
}

export const propertyService = new PropertyService();
