import 'reflect-metadata';
import { logger } from '@rsbuild/core';
import { container } from 'tsyringe';

import { DatabaseService } from '~/database/database.service';

const run = async (): Promise<void> => {
  const database = container.resolve(DatabaseService);
  const isConnected = await database.connect();

  if (isConnected) {
    try {
      const migrations = await database.dataSource.runMigrations();
      logger.success(`${migrations.length} migration(s) applied.`);
    } catch (error) {
      logger.error('Migration failed', error);
    } finally {
      await database.disconnect();
    }
  }
};

run();
