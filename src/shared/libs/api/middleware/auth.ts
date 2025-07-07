import type { Middleware } from 'openapi-fetch';

/**
 * Mock authentication middleware to add Bearer token to requests
 */
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    try {
      // Mock token for development
      const token = 'mock-jwt-token';
      if (token) {
        request.headers.set('Authorization', `Bearer ${token}`);
      }
    } catch (error) {
      console.error('Error fetching authorization token:', error);
    }

    return request;
  },
};

export default authMiddleware;
