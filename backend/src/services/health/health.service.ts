import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';

import type { HealthReport } from '~/types/api';

export type { HealthReport } from '~/types/api';

@injectable()
export class HealthService {
  check(): HealthReport {
    const report: HealthReport = { status: 'ok' };

    logger.info('API health check completed', report);

    return report;
  }
}
