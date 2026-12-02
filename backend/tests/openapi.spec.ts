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
        '/api/auth/get-session': expect.any(Object),
        '/api/auth/sign-in/email': expect.any(Object),
        '/api/auth/sign-out': expect.any(Object),
        '/api/auth/sign-up/email': expect.any(Object),
      }),
    });
  });

  it('references reusable schemas for every response with a body', () => {
    const responses = [
      openApiDocument.paths['/api/auth/sign-up/email'].post.responses,
      openApiDocument.paths['/api/auth/sign-in/email'].post.responses,
      openApiDocument.paths['/api/auth/get-session'].get.responses,
      openApiDocument.paths['/api/auth/sign-out'].post.responses,
      openApiDocument.paths['/api/products'].get.responses,
      openApiDocument.paths['/api/products'].post.responses,
      openApiDocument.paths['/api/products/{id}'].get.responses,
      openApiDocument.paths['/api/products/{id}'].patch.responses,
      openApiDocument.paths['/api/products/{id}'].delete.responses,
      openApiDocument.paths['/api/openapi.json'].get.responses,
      openApiDocument.paths['/health'].get.responses,
    ];

    for (const response of responses.flatMap(Object.values)) {
      if (response.description === 'Product deleted') {
        expect(response).not.toHaveProperty('content');
        continue;
      }

      expect(response).toMatchObject({
        content: {
          'application/json': {
            schema: {
              $ref: expect.stringMatching(/^#\/components\/schemas\//),
            },
          },
        },
      });
    }

    expect(openApiDocument.components).toMatchObject({
      parameters: {
        ProductId: expect.any(Object),
      },
      schemas: {
        AuthSession: expect.any(Object),
        AuthUser: expect.any(Object),
        CurrentUserResponse: expect.any(Object),
        ErrorResponse: expect.any(Object),
        HealthReport: expect.any(Object),
        OpenApiDocument: expect.any(Object),
        Product: expect.any(Object),
        ProductCollection: expect.any(Object),
        SignInResponse: expect.any(Object),
        SignOutResponse: expect.any(Object),
        SignUpResponse: expect.any(Object),
      },
    });
  });
});
