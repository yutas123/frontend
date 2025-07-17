import type { Middleware } from 'openapi-fetch';


/**
 * API用モックミドルウェア
 * モックデータを__mock__ディレクトリから各HTTPメソッド別に取得する
 */
const mockMiddleware: Middleware = {
  async onRequest({ request }) {
    // NEXT_PUBLIC_USE_MOCKが有効な場合のみモックミドルウェアを適用
    if (process.env.NEXT_PUBLIC_USE_MOCK !== 'true') {
      return undefined;
    }

    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method.toLowerCase();

    try {
      // Express mock サーバーを使用
      const mockServerUrl = `http://localhost:4010${pathname}`;
      
      console.log(`[Mock Middleware] Fetching mock data from: ${mockServerUrl}`);

      const mockResponse = await fetch(mockServerUrl, {
        method: request.method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: request.method !== 'GET' && request.method !== 'HEAD' ? await request.text() : undefined,
      });

      if (!mockResponse.ok) {
        console.warn(`[Mock Middleware] Mock data not found: ${mockServerUrl}`);
        return undefined;
      }

      const mockData = mockResponse.status === 204 ? null : await mockResponse.json();

      console.log(`[Mock Middleware] Using mock data for ${method.toUpperCase()} ${pathname}:`, mockData);


      // Express mock サーバーのレスポンスをそのまま返す
      const responseBody = mockResponse.status === 204 ? '' : JSON.stringify(mockData);

      return new Response(responseBody, {
        status: mockResponse.status,
        statusText: mockResponse.statusText,
        headers: {
          'Content-Type': 'application/json',
          'X-Mock-Data': 'true',
          'X-Mock-Method': method.toUpperCase(),
        },
      });
    } catch (error) {
      console.error(`[Mock Middleware] Error fetching mock data for ${method.toUpperCase()} ${pathname}:`, error);
      return undefined;
    }
  },
};

export default mockMiddleware;
