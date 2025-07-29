import type { StatusCodes } from '@/modules/Error/types/error';

class HttpError extends Error {
  constructor(statusCode: StatusCodes) {
    super(`HTTP Error: ${statusCode}`);
  }
}

export default HttpError;
