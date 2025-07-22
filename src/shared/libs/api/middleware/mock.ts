import type { Middleware } from 'openapi-fetch';
import { CLEAN_MOCK_DATA } from './endpoints';

/**
 * パスパラメータマッチング
 */
function findMatchingMockData(method: string, pathname: string): any {
  const key = `${method.toUpperCase()}:${pathname}`;
  
  if (CLEAN_MOCK_DATA[key]) {
    return CLEAN_MOCK_DATA[key];
  }
  
  for (const mockKey in CLEAN_MOCK_DATA) {
    const [mockMethod, mockPath] = mockKey.split(':');
    if (mockMethod !== method.toUpperCase()) continue;
    
    const mockSegments = mockPath.split('/');
    const pathSegments = pathname.split('/');
    
    if (mockSegments.length !== pathSegments.length) continue;
    
    let isMatch = true;
    for (let i = 0; i < mockSegments.length; i++) {
      const mockSegment = mockSegments[i];
      const pathSegment = pathSegments[i];
      
      if (mockSegment.startsWith('{') && mockSegment.endsWith('}')) {
        continue;
      }
      
      if (mockSegment !== pathSegment) {
        isMatch = false;
        break;
      }
    }
    
    if (isMatch) {
      return CLEAN_MOCK_DATA[mockKey];
    }
  }
  
  return null;
}

/**
 * ステータスコードを取得
 */
function getStatusCode(method: string, data: any): number {
  switch (method.toLowerCase()) {
    case 'post':
      return 201;
    case 'delete':
      if (data?.message === 'No Content') {
        return 204;
      }
      return 200;
    default:
      return 200;
  }
}

/**
 * API用モックミドルウェア  
 * 静的にインポートされたモックデータを使用
 */
const mockMiddleware: Middleware = {
  async onRequest({ request }) {
    console.log(`[Mock Middleware] NEXT_PUBLIC_USE_MOCK: ${process.env.NEXT_PUBLIC_USE_MOCK}`);
    
    if (process.env.NEXT_PUBLIC_USE_MOCK !== 'true') {
      console.log(`[Mock Middleware] Mock disabled, env: ${process.env.NEXT_PUBLIC_USE_MOCK}`);
      return undefined;
    }

    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method.toLowerCase();

    try {
      const data = findMatchingMockData(method, pathname);
      
      if (!data) {
        console.warn(`[Mock Middleware] Mock data not found for: ${method.toUpperCase()} ${pathname}`);
        return undefined;
      }

      const statusCode = getStatusCode(method, data);
      console.log(`[Mock Middleware] Using static mock data for ${method.toUpperCase()} ${pathname}:`, data);

      if (statusCode === 204) {
        return new Response('', {
          status: 204,
          headers: {
            'Content-Type': 'application/json',
            'X-Mock-Data': 'true',
            'X-Mock-Method': method.toUpperCase(),
          },
        });
      }

      return new Response(JSON.stringify(data), {
        status: statusCode,
        headers: {
          'Content-Type': 'application/json',
          'X-Mock-Data': 'true',
          'X-Mock-Method': method.toUpperCase(),
        },
      });
    } catch (error) {
      console.error(`[Mock Middleware] Error loading mock data for ${method.toUpperCase()} ${pathname}:`, error);
      return undefined;
    }
  },
};

export default mockMiddleware;
