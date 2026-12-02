import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const swaggerHandler = {};

  return {
    get: rs.fn(),
    openApiDocument: {},
    openApiHandler: rs.fn(),
    serve: {},
    setup: rs.fn(() => swaggerHandler),
    swaggerHandler,
    use: rs.fn(),
  };
});

rs.mock('express', () => ({
  Router: () => ({ get: mocks.get, use: mocks.use }),
}));
rs.mock('swagger-ui-express', () => ({
  default: { serve: mocks.serve, setup: mocks.setup },
}));
rs.mock('~/controllers/openapi.controller', () => ({
  OpenApiController: class OpenApiController {
    get = mocks.openApiHandler;
  },
}));
rs.mock('~/openapi', () => ({ openApiDocument: mocks.openApiDocument }));

import { documentationRouter } from '~/routes/docs.routes';

describe('documentationRouter', () => {
  it('serves the OpenAPI document and Swagger UI', () => {
    expect(documentationRouter).toEqual({ get: mocks.get, use: mocks.use });
    expect(mocks.get).toHaveBeenCalledWith(
      '/openapi.json',
      mocks.openApiHandler,
    );
    expect(mocks.use).toHaveBeenCalledWith(
      '/docs',
      mocks.serve,
      mocks.swaggerHandler,
    );
  });
});
