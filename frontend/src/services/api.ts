import axios from 'axios';

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

/**
 * Shared HTTP client. Requests carry the session cookie, and a 401 from any
 * endpoint outside `/auth` tells the app the session has expired.
 */
export const api = axios.create({
  baseURL: import.meta.env.PUBLIC_API_URL ?? '/api',
  withCredentials: true,
});

api.interceptors.response.use(undefined, (error: unknown) => {
  if (
    axios.isAxiosError(error) &&
    error.response?.status === 401 &&
    !error.config?.url?.startsWith('/auth')
  ) {
    unauthorizedHandler?.();
  }

  return Promise.reject(error);
});

/** Registers the callback run when the API rejects the current session. */
export const setUnauthorizedHandler = (
  handler: UnauthorizedHandler | null,
): void => {
  unauthorizedHandler = handler;
};
