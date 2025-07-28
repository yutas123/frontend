import type { Middleware } from 'openapi-fetch';

/**
 * エンドポイントデバッグ用ミドルウェア
 */
const specifyMiddleware: Middleware = {
  async onResponse({ response }) {
    /**
     * 特定のエンドポイントを制御
     */
    const specifyEndpoint = [
      'specify',
      // '/api/v1/properties/{id}'
    ];
    if (specifyEndpoint.some((endpoint) => response.url.indexOf(endpoint) !== -1)) {
      const text = await response.text();
      return new Response(text, {
        status: 503,
        statusText: 'Service Unavailable',
        headers: response.headers,
      });
    }
  },
};

export default specifyMiddleware;
