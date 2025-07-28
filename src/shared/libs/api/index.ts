'use client';

import createFetchClient from 'openapi-fetch';
import createClient from 'openapi-react-query';
import { clientConfig } from '@/shared/libs/api/clientConfig';
import authMiddleware from '@/shared/libs/api/middleware/auth';
import debugMiddleware from '@/shared/libs/api/middleware/debug';
import mockMiddleware from '@/shared/libs/api/middleware/mock';
import type { paths } from '@/shared/libs/api/types/schema';

/** Options for each client instance */
// export interface ClientOptions extends Omit<RequestInit, "headers"> {
//   /** set the common root URL for all API requests */
//   baseUrl?: string;
//   /** custom fetch (defaults to globalThis.fetch) */
//   fetch?: (input: Request) => Promise<Response>;
//   /** custom Request (defaults to globalThis.Request) */
//   Request?: typeof Request;
//   /** global querySerializer */
//   querySerializer?: QuerySerializer<unknown> | QuerySerializerOptions;
//   /** global bodySerializer */
//   bodySerializer?: BodySerializer<unknown>;
//   headers?: HeadersOptions;
//   /** RequestInit extension object to pass as 2nd argument to fetch when supported (defaults to undefined) */
//   requestInitExt?: Record<string, unknown>;
// }
/**
 * Default fetch client instance
 */
const client = createFetchClient<paths>(clientConfig);

// Apply mock middleware first (it will return early if not enabled)
client.use(mockMiddleware);
client.use(authMiddleware);
client.use(debugMiddleware);

const $api = createClient(client);
export { $api, client };
