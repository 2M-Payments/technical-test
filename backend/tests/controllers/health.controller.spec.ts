import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { HealthController } from '~/controllers/health.controller';
import type { HealthReport } from '~/services/health/health.service';

describe('HealthController', () => {
  it('returns the liveness response', async () => {
    const health: HealthReport = { status: 'ok' };
    const check = rs.fn().mockReturnValue(health);
    const json = rs.fn();
    const controller = new HealthController({ check } as never);

    await controller.check({} as Request, { json } as unknown as Response);

    expect(json).toHaveBeenCalledWith(health);
  });
});
