import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  check: rs.fn(),
  get: rs.fn(),
  healthService: {},
  resolve: rs.fn(),
}));

rs.mock('express', () => ({ Router: () => ({ get: mocks.get }) }));
rs.mock('tsyringe', () => ({ container: { resolve: mocks.resolve } }));
rs.mock('~/controllers/health.controller', () => ({
  HealthController: class HealthController {
    constructor(_healthService: unknown) {}

    check = mocks.check;
  },
}));
rs.mock('~/services/health/health.service', () => ({
  HealthService: class HealthService {},
}));

import { healthRouter } from '~/routes/health.routes';

describe('healthRouter', () => {
  it('maps the health endpoint to the health controller', () => {
    expect(healthRouter).toEqual({ get: mocks.get });
    expect(mocks.resolve).toHaveBeenCalledOnce();
    expect(mocks.get).toHaveBeenCalledWith('/health', expect.any(Function));
  });
});
