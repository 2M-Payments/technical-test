import { describe, expect, it } from '@rstest/core';

import { openApiDocument } from '~/openapi';

describe('OpenAPI document', () => {
  it('documents the API availability and e-mail-password authentication endpoints', () => {
    expect(openApiDocument).toMatchObject({
      openapi: '3.0.3',
      info: {
        title: 'Technical Test API',
        version: '1.0.0',
      },
      paths: expect.objectContaining({
        '/health': expect.any(Object),
        '/api/auth/sign-in/email': expect.any(Object),
        '/api/auth/sign-out': expect.any(Object),
        '/api/auth/sign-up/email': expect.any(Object),
      }),
    });
  });
});
