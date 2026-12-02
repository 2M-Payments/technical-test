import cors from 'cors';
import type { RequestHandler } from 'express';

/**
 * Allows browsers on the trusted origins (e.g. the frontend) to call the API
 * with the session cookie.
 *
 * @param origins - Origins allowed to make credentialed requests.
 */
export const createCorsMiddleware = (origins: string[]): RequestHandler =>
  cors({ origin: origins, credentials: true });
