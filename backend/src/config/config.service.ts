import { logger } from '@rsbuild/core';
import { config } from 'dotenv';
import { singleton } from 'tsyringe';

import { environmentSchema, type Environment } from '~/config';

@singleton()
export class ConfigService {
  readonly environment: Environment;

  constructor() {
    config({ quiet: true });

    const result = environmentSchema.safeParse(process.env);

    if (result.error) {
      logger.error('invalid environment variables', result.error.flatten());
      throw new Error('invalid environment variables');
    }

    this.environment = result.data;
  }

  get<Key extends keyof Environment>(key: Key): Environment[Key] {
    return this.environment[key];
  }
}
