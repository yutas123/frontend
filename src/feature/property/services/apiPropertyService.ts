import { client } from '@/shared/libs/api';
import type { components } from '@/shared/libs/api/types/schema';

// Use the OpenAPI generated types
type Property = components['schemas']['Property'];

export class ApiPropertyService {
  /**
   * Fetch properties using openapi-react-query integration
   * This demonstrates the proper way to use OpenAPI generated types
   */
  async getProperties(): Promise<Property[]> {
    try {
      const { data, error } = await client.GET('/properties');
      
      if (error) {
        console.error('API Error:', error);
        throw new Error(error.message || 'Failed to fetch properties');
      }
      
      return data || [];
    } catch (error) {
      console.error('Failed to fetch properties:', error);
      throw error;
    }
  }

  /**
   * Search properties by label or value
   */
  searchProperties(query: string, properties: Property[]): Property[] {
    if (!query.trim()) {
      return properties;
    }

    const searchQuery = query.toLowerCase();
    return properties.filter((property) => {
      const searchText = `${property.label} ${property.value}`.toLowerCase();
      return searchText.includes(searchQuery);
    });
  }
}

export const apiPropertyService = new ApiPropertyService();