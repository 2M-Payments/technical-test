import { performance } from 'node:perf_hooks';

import type {
  HealthCheck,
  HealthCheckContext,
  HealthIndicator,
} from '~/services/health/checks/health-check.interface';

const DATABASE_TIMEOUT_MS = 1_000;

export class DatabaseCheck implements HealthCheck {
  async check({
    database,
  }: HealthCheckContext): Promise<[string, HealthIndicator]> {
    if (!database.isConnected) {
      return [
        'database',
        { status: 'down', message: 'database connection is not initialized' },
      ];
    }

    const startedAt = performance.now();
    const [result] = await Promise.allSettled([
      this.withTimeout(
        Promise.resolve().then(() => database.dataSource.query('SELECT 1')),
      ),
    ]);

    if (result.status === 'fulfilled') {
      return [
        'database',
        {
          status: 'up',
          responseTime: Math.round(performance.now() - startedAt),
        },
      ];
    }

    return [
      'database',
      {
        status: 'down',
        message: this.errorMessage(result.reason, 'database unavailable'),
      },
    ];
  }

  private withTimeout<T>(operation: Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error('database health check timed out')),
        DATABASE_TIMEOUT_MS,
      );

      operation.then(
        (value) => {
          clearTimeout(timeout);
          resolve(value);
        },
        (error: unknown) => {
          clearTimeout(timeout);
          reject(error);
        },
      );
    });
  }

  private errorMessage(reason: unknown, fallback: string): string {
    return reason instanceof Error ? reason.message : fallback;
  }
}
