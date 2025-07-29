import type { Middleware } from 'openapi-fetch';

/**
 * APIデバッグ用ミドルウェア - 全てのAPI呼び出しをログ出力
 */
const debugMiddleware: Middleware = {
  async onRequest({ request }) {
    console.log('[debug] 🚀 API Request:', {
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(request.headers.entries()),
    });
  },
  async onResponse({ request, response }) {
    const responseClone = response.clone();
    let responseData: any;

    try {
      const text = await responseClone.text();
      responseData = text ? JSON.parse(text) : null;
    } catch {
      responseData = 'Failed to parse response';
      console.error('[debug] 📥 API Response:', {
        method: request.method,
        url: request.url,
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        data: responseData,
      });
    }

    console.log('[debug] 📥 API Response:', {
      method: request.method,
      url: request.url,
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      data: responseData,
    });
  },
};

export default debugMiddleware;
