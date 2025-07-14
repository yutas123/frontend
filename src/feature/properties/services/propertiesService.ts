import { v4 as uuidv4 } from 'uuid';
import type {
  Properties,
  PropertiesRegistrationFormData,
  RegisteredProperties,
} from '@/feature/properties/types/properties';
import { client } from '@/shared/libs/api';

export class PropertiesService {
  async getProperties(): Promise<Properties[]> {
    try {
      const { data, error } = await client.GET('/api/v1/properties/search', {});

      if (data && !error) {
        // APIのデータ構造をPropertiesに変換
        return data.items.map((item) => ({
          label: item.name,
          value: item.id,
        }));
      } else {
        return [];
      }
    } catch (error) {
      console.error('Failed to fetch properties:', error);
      return [];
    }
  }

  async searchProperties(query: string, properties: Properties[]): Promise<Properties[]> {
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

  async registerProperties(formData: PropertiesRegistrationFormData): Promise<RegisteredProperties> {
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

export const propertyService = new PropertiesService();
