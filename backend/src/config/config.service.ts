import { logger } from '@rsbuild/core';
import { config } from 'dotenv';
import { singleton } from 'tsyringe';

import { environmentSchema } from '~/config';
import type { Environment } from '~/types/config';

@singleton()
export class ConfigService {
  readonly environment: Environment;

  constructor() {
    config({ quiet: true });

    const result = environmentSchema.safeParse(process.env);

    if (result.error) {
      logger.error('Invalid environment variables', result.error.flatten());
      throw new Error('Invalid environment variables');
    }

    this.environment = result.data;
  }

  get<Key extends keyof Environment>(key: Key): Environment[Key] {
    return this.environment[key];
  }
}
