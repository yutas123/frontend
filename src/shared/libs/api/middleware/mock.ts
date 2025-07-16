import type { Middleware } from 'openapi-fetch';

/**
 * API用モックミドルウェア
 * モックデータを__mock__ディレクトリから取得する
 */
const mockMiddleware: Middleware = {
  async onRequest({ request, options }) {
    // NEXT_PUBLIC_USE_MOCKが有効な場合のみモックミドルウェアを適用
    if (process.env.NEXT_PUBLIC_USE_MOCK !== 'true') {
      return undefined;
    }

    const url = new URL(request.url);
    const pathname = url.pathname;

    // 現在はGETリクエストのみ有効
    if (request.method !== 'GET') {
      return undefined;
    }

    try {
      const basePath = process.env.NODE_ENV === 'development' ? undefined : process.env.NEXT_PUBLIC_APP_BASE_PATH || '';

      const mockDataUrl = `${basePath}/__mock__${pathname}/data.json`;

      console.log(`[Mock Middleware] Fetching mock data from: ${mockDataUrl}`);

      const mockResponse = await fetch(mockDataUrl);

      if (!mockResponse.ok) {
        console.warn(`[Mock Middleware] Mock data not found: ${mockDataUrl}`);
        return undefined;
      }

      const mockData = await mockResponse.json();

      console.log(`[Mock Middleware] Using mock data for ${pathname}:`, mockData);

      return new Response(JSON.stringify(mockData), {
        status: 200,
        statusText: 'OK',
        headers: {
          'Content-Type': 'application/json',
          'X-Mock-Data': 'true',
        },
      });
    } catch (error) {
      console.error(`[Mock Middleware] Error fetching mock data:`, error);
      return undefined;
    }
  },
};

export default mockMiddleware;
