import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { AxiosError, AxiosHeaders, type InternalAxiosRequestConfig } from 'axios';

import { api, setUnauthorizedHandler } from '~/services/api';

const rejectWith = (url: string, status: number) => {
  const config = { url, headers: new AxiosHeaders() } as InternalAxiosRequestConfig;

  return Promise.reject(
    new AxiosError('Request failed', 'ERR_BAD_REQUEST', config, undefined, {
      status,
      statusText: '',
      data: {},
      headers: {},
      config,
    }),
  );
};

describe('api client', () => {
  afterEach(() => setUnauthorizedHandler(null));

  it('sends the session cookie to the API', () => {
    expect(api.defaults.withCredentials).toBe(true);
    expect(api.defaults.baseURL).toBe('/api');
  });

  it('reports an expired session when a protected endpoint answers 401', async () => {
    const handler = rs.fn();
    setUnauthorizedHandler(handler);
    api.defaults.adapter = (config) => rejectWith(config.url ?? '', 401);

    await expect(api.get('/products')).rejects.toBeInstanceOf(AxiosError);
    expect(handler).toHaveBeenCalledOnce();
  });

  it('ignores 401 from auth endpoints and other error statuses', async () => {
    const handler = rs.fn();
    setUnauthorizedHandler(handler);

    api.defaults.adapter = (config) => rejectWith(config.url ?? '', 401);
    await expect(api.post('/auth/sign-in/email')).rejects.toBeInstanceOf(AxiosError);

    api.defaults.adapter = (config) => rejectWith(config.url ?? '', 500);
    await expect(api.get('/products')).rejects.toBeInstanceOf(AxiosError);

    expect(handler).not.toHaveBeenCalled();
  });
});
