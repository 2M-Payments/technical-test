import 'reflect-metadata';
import { getMigrations } from 'better-auth/db/migration';
import { logger } from '@rsbuild/core';

import { auth, authDatabase } from '~/auth';

const migrate = async (): Promise<void> => {
  const { runMigrations, toBeAdded, toBeAddedIndexes, toBeCreated } =
    await getMigrations(auth.options);
  const pendingChanges =
    toBeCreated.length + toBeAdded.length + toBeAddedIndexes.length;

  if (pendingChanges === 0) {
    logger.info('Better Auth schema is up to date.');
    return;
  }

  await runMigrations();
  logger.info(`Applied ${pendingChanges} Better Auth schema change(s).`);
};

const run = async (): Promise<void> => {
  try {
    await migrate();
  } catch (error: unknown) {
    logger.error('Better Auth migration failed.', error);
    process.exitCode = 1;
  } finally {
    await authDatabase.end();
  }
};

void run();
