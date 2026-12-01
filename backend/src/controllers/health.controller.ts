import type { Request, Response } from 'express';

import { HealthService } from '~/services/health/health.service';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  /**
   * @openapi
   * /health:
   *   get:
   *     tags: [Health]
   *     summary: Check API liveness
   *     responses:
   *       200:
   *         description: API is available
   */
  check(_req_: Request, res: Response): Response {
    return res.json(this.healthService.check());
  }
}
