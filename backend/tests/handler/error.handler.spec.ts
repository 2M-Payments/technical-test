import { describe, expect, it } from '@rstest/core';

import { HttpRequestError } from '~/handler/error.handler';

describe('HttpRequestError', () => {
  it('preserves the HTTP status and error details', () => {
    const error = new HttpRequestError('resource not found', 404);

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(HttpRequestError);
    expect(error.message).toBe('resource not found');
    expect(error.status).toBe(404);
    expect(error.stack).toBeDefined();
  });
});
