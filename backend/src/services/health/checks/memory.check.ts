import type {
  HealthCheck,
  HealthCheckContext,
  HealthIndicator,
} from '~/services/health/checks/health-check.interface';

const HEAP_USAGE_THRESHOLD_BYTES = 512 * 1024 * 1024;

export class MemoryCheck implements HealthCheck {
  async check(
    _context: HealthCheckContext,
  ): Promise<[string, HealthIndicator]> {
    const used = process.memoryUsage().heapUsed;

    return [
      'memory_heap',
      {
        status: used < HEAP_USAGE_THRESHOLD_BYTES ? 'up' : 'down',
        used,
        threshold: HEAP_USAGE_THRESHOLD_BYTES,
      },
    ];
  }
}
