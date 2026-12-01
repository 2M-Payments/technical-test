import 'reflect-metadata';
import { logger } from '@rsbuild/core';
import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';
import { User } from '~/database/entities/user.entity';
import { createSeedUsers } from '~/database/factories/user.factory';

const seed = async (): Promise<void> => {
  const users = createSeedUsers();
  const database = container.resolve(DatabaseService);

  if (!(await database.connect())) {
    process.exitCode = 1;
    return;
  }

  try {
    await database.dataSource.runMigrations();
    await database.dataSource.getRepository(User).upsert(users, ['email']);
    logger.success(`${users.length} user(s) seeded.`);
  } finally {
    await database.disconnect();
  }
};

seed().catch((error: unknown) => {
  logger.error('Seed failed.', error);
  process.exitCode = 1;
});
