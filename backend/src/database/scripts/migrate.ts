import 'reflect-metadata';
import { logger } from '@rsbuild/core';

import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';

const runMigrations = async (): Promise<void> => {
  const database = container.resolve(DatabaseService);
  const isConnected = await database.connect();

  if (isConnected) {
    try {
      const migrations = await database.dataSource.runMigrations();
      logger.success(`${migrations.length} migration(s) applied.`);
    } catch (error) {
      logger.error('migration failed', error);
    } finally {
      await database.disconnect();
    }
  }
};

runMigrations();
