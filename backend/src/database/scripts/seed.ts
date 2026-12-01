import 'reflect-metadata';
import { logger } from '@rsbuild/core';

import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';
import { User } from '~/database/entities/user.entity';
import { createSeedUsers } from '~/database/factories/user.factory';

const seed = async (): Promise<void> => {
  const users = createSeedUsers();
  const database = container.resolve(DatabaseService);

  const isConnected = await database.connect();

  if (isConnected) {
    try {
      await database.dataSource.runMigrations();
      await database.dataSource.getRepository(User).upsert(users, ['email']);
      logger.success(`${users.length} user(s) seeded.`);
    } catch (e) {
      logger.error('error seeding data', e);
    } finally {
      await database.disconnect();
    }
  }

  process.exit(0);
};

seed();
