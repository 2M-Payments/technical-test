import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';

import type { HealthReport } from '~/dtos/health.dto';

export type { HealthReport } from '~/dtos/health.dto';

@injectable()
export class HealthService {
  check(): HealthReport {
    logger.info('Checking API health');

    const report: HealthReport = { status: 'ok' };

    logger.info('API health check completed', report);

    return report;
  }
}
