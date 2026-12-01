import { statfs } from 'node:fs/promises';

import type {
  HealthCheck,
  HealthCheckContext,
  HealthIndicator,
} from '~/services/health/checks/health-check.interface';

const DISK_USAGE_THRESHOLD = 0.9;

export class DiskCheck implements HealthCheck {
  async check(
    _context: HealthCheckContext,
  ): Promise<[string, HealthIndicator]> {
    const [result] = await Promise.allSettled([statfs(process.cwd())]);

    if (result.status === 'fulfilled') {
      const disk = result.value;
      const total = disk.bsize * disk.blocks;
      const used = total - disk.bsize * disk.bavail;
      const usage = total === 0 ? 1 : used / total;

      return [
        'disk',
        {
          status: usage < DISK_USAGE_THRESHOLD ? 'up' : 'down',
          used,
          total,
          usage,
        },
      ];
    }

    return [
      'disk',
      {
        status: 'down',
        message: this.errorMessage(result.reason, 'disk unavailable'),
      },
    ];
  }

  private errorMessage(reason: unknown, fallback: string): string {
    return reason instanceof Error ? reason.message : fallback;
  }
}
