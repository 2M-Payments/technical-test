import 'reflect-metadata';
import { describe, expect, it } from '@rstest/core';

import { HealthService } from '~/services/health/health.service';

describe('HealthService', () => {
  it('returns an OK liveness response', () => {
    expect(new HealthService().check()).toEqual({ status: 'ok' });
  });
});
