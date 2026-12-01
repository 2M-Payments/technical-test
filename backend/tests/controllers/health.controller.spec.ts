import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { HealthController } from '~/controllers/health.controller';
import type { HealthReport } from '~/services/health.service';

describe('HealthController', () => {
  it('returns OK when every health indicator is available', async () => {
    const health: HealthReport = {
      status: 'ok',
      info: {},
      error: {},
      details: {},
    };
    const check = rs.fn().mockResolvedValue(health);
    const status = rs.fn().mockReturnValue({ json: rs.fn() });
    const controller = new HealthController({ check } as never);

    await controller.check({} as Request, { status } as unknown as Response);

    expect(status).toHaveBeenCalledWith(200);
  });

  it('returns service unavailable when an indicator is down', async () => {
    const health: HealthReport = {
      status: 'error',
      info: {},
      error: { database: { status: 'down', message: 'connection refused' } },
      details: {
        database: { status: 'down', message: 'connection refused' },
      },
    };
    const json = rs.fn();
    const check = rs.fn().mockResolvedValue(health);
    const status = rs.fn().mockReturnValue({ json });
    const controller = new HealthController({ check } as never);

    await controller.check({} as Request, { status } as unknown as Response);

    expect(status).toHaveBeenCalledWith(503);
    expect(json).toHaveBeenCalledWith(health);
  });
});
