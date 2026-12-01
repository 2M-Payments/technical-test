import type { DatabaseService } from '~/database/database.service';

export type HealthIndicator = {
  status: 'up' | 'down';
  [key: string]: number | string;
};

export type HealthCheckContext = {
  database: DatabaseService;
};

export interface HealthCheck {
  check(context: HealthCheckContext): Promise<[string, HealthIndicator]>;
}
