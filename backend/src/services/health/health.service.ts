import { injectable } from 'tsyringe';

export type HealthReport = {
  status: 'ok';
};

@injectable()
export class HealthService {
  check(): HealthReport {
    return { status: 'ok' };
  }
}
