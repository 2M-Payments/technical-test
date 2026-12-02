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
        '/api/localities': expect.any(Object),
        '/api/localities/{id}': expect.any(Object),
        '/api/products/bulk': expect.any(Object),
        '/api/users/me/localities': expect.any(Object),
      }),
    });
  });

  it('references reusable schemas for every response with a body', () => {
    for (const path of Object.values(openApiDocument.paths)) {
      for (const operation of Object.values(path)) {
        if (
          !operation ||
          typeof operation !== 'object' ||
          !('responses' in operation)
        ) {
          continue;
        }

        for (const [status, response] of Object.entries(operation.responses)) {
          if (status === '204') {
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
      }
    }

    expect(openApiDocument.components).toMatchObject({
      parameters: {
        ProductId: expect.any(Object),
        LocalityId: expect.any(Object),
      },
      securitySchemes: {
        cookieAuth: {
          in: 'cookie',
          name: 'session_token',
          type: 'apiKey',
        },
      },
      schemas: {
        AuthSession: expect.any(Object),
        AuthUser: expect.any(Object),
        AuthErrorResponse: expect.any(Object),
        CurrentUserResponse: expect.any(Object),
        ErrorResponse: expect.any(Object),
        HealthReport: expect.any(Object),
        Locality: expect.any(Object),
        LocalityCollection: expect.any(Object),
        OpenApiDocument: expect.any(Object),
        CreateManyProductsInput: expect.any(Object),
        CreateManyProductsResponse: expect.any(Object),
        DeleteManyProductsInput: expect.any(Object),
        DeleteManyProductsResponse: expect.any(Object),
        Product: expect.any(Object),
        PaginatedProducts: expect.any(Object),
        SignInResponse: expect.any(Object),
        SignOutResponse: expect.any(Object),
        SignUpResponse: expect.any(Object),
        UserLocalityIdsInput: expect.any(Object),
        UserLocalityIdsResponse: expect.any(Object),
      },
    });

    expect(
      openApiDocument.components.schemas.UpdateLocalityInput,
    ).toMatchObject({
      minProperties: 1,
      properties: {
        name: { minLength: 1, type: 'string' },
      },
    });
  });
});
