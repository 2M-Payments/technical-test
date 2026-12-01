import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const handler = {};

  return {
    all: rs.fn(),
    auth: {},
    handler,
    toNodeHandler: rs.fn(() => handler),
  };
});

rs.mock('better-auth/node', () => ({ toNodeHandler: mocks.toNodeHandler }));
rs.mock('express', () => ({ Router: () => ({ all: mocks.all }) }));
rs.mock('~/auth', () => ({ auth: mocks.auth }));

import { authRouter } from '~/routes/auth.routes';

describe('authRouter', () => {
  it('delegates every auth endpoint to Better Auth', () => {
    expect(authRouter).toEqual({ all: mocks.all });
    expect(mocks.all).toHaveBeenCalledWith('/*splat', mocks.handler);
  });
});
