import type { Request, Response } from 'express';

import { HealthService } from '~/services/health/health.service';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  check = async (_request: Request, response: Response): Promise<Response> => {
    const health = await this.healthService.check();
    const statusCode = health.status === 'ok' ? 200 : 503;

    return response.status(statusCode).json(health);
  };
}
