import { config } from 'dotenv';
import { injectable } from 'tsyringe';
import { z } from 'zod';

import { environmentSchema, type Environment } from '~/config';

@injectable()
export class ConfigService {
  readonly environment: Environment;

  constructor() {
    config({ quiet: true });

    const result = environmentSchema.safeParse(process.env);

    if (result.error) {
      throw new Error(
        `invalid environment configuration:\n${z.prettifyError(result.error)}`,
      );
    }

    this.environment = result.data;
  }

  get = <Key extends keyof Environment>(key: Key): Environment[Key] =>
    this.environment[key];
}
