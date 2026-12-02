import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  authRouter: {},
  documentationRouter: {},
  healthRouter: {},
  productRouter: {},
  use: rs.fn(),
}));

rs.mock('express', () => ({ Router: () => ({ use: mocks.use }) }));
rs.mock('~/routes/auth.routes', () => ({ authRouter: mocks.authRouter }));
rs.mock('~/routes/docs.routes', () => ({
  documentationRouter: mocks.documentationRouter,
}));
rs.mock('~/routes/health.routes', () => ({
  healthRouter: mocks.healthRouter,
}));
rs.mock('~/routes/product.routes', () => ({
  productRouter: mocks.productRouter,
}));

import { authRouter, routes } from '~/routes';

describe('routes', () => {
  it('mounts documentation, product, and health routes while exposing the auth router', () => {
    expect(authRouter).toBe(mocks.authRouter);
    expect(routes).toEqual({ use: mocks.use });
    expect(mocks.use).toHaveBeenCalledWith('/api', mocks.documentationRouter);
    expect(mocks.use).toHaveBeenCalledWith('/api', mocks.productRouter);
    expect(mocks.use).toHaveBeenCalledWith(mocks.healthRouter);
  });
});
