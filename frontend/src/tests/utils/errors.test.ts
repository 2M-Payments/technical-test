import { describe, expect, it } from '@rstest/core';
import { AxiosError, AxiosHeaders } from 'axios';

import { getErrorMessage } from '~/utils/errors';

const axiosError = (status?: number, data?: unknown) =>
  new AxiosError(
    'Request failed',
    'ERR_BAD_RESPONSE',
    undefined,
    undefined,
    status
      ? {
          status,
          statusText: '',
          data,
          headers: {},
          config: { headers: new AxiosHeaders() },
        }
      : undefined,
  );

describe('getErrorMessage', () => {
  it('returns the API message from an HTTP error', () => {
    expect(getErrorMessage(axiosError(404, { message: 'Product not found.' }))).toBe(
      'Product not found.',
    );
  });

  it('uses the fallback when the API sends no message', () => {
    expect(getErrorMessage(axiosError(500, {}), 'Falhou.')).toBe('Falhou.');
  });

  it('explains when the API cannot be reached', () => {
    expect(getErrorMessage(axiosError())).toBe('Não foi possível conectar à API.');
  });

  it('reads plain errors and falls back for unknown values', () => {
    expect(getErrorMessage(new Error('boom'))).toBe('boom');
    expect(getErrorMessage('???', 'Falhou.')).toBe('Falhou.');
  });
});
