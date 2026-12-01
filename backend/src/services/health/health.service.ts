import { injectable } from 'tsyringe';

import { DatabaseService } from '~/database/database.service';
import { DatabaseCheck } from '~/services/health/checks/database.check';
import { DiskCheck } from '~/services/health/checks/disk.check';
import type {
  HealthCheck,
  HealthIndicator,
} from '~/services/health/checks/health-check.interface';
import { MemoryCheck } from '~/services/health/checks/memory.check';

type HealthDetails = Record<string, HealthIndicator>;

export type HealthReport = {
  status: 'ok' | 'error';
  info: HealthDetails;
  error: HealthDetails;
  details: HealthDetails;
};

@injectable()
export class HealthService {
  private static readonly checks: HealthCheck[] = [
    new DatabaseCheck(),
    new DiskCheck(),
    new MemoryCheck(),
  ];

  constructor(private readonly database: DatabaseService) {}

  check = async (): Promise<HealthReport> => {
    const details = Object.fromEntries(
      await Promise.all(
        HealthService.checks.map((check) =>
          check.check({ database: this.database }),
        ),
      ),
    ) as HealthDetails;
    const entries = Object.entries(details);
    const isHealthy = entries.every(
      ([, indicator]) => indicator.status === 'up',
    );

    return {
      status: isHealthy ? 'ok' : 'error',
      info: Object.fromEntries(
        entries.filter(([, indicator]) => indicator.status === 'up'),
      ),
      error: Object.fromEntries(
        entries.filter(([, indicator]) => indicator.status === 'down'),
      ),
      details,
    };
  };
}
