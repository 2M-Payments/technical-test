import 'reflect-metadata';
import express from 'express';
import { logger } from '@rsbuild/core';
import { ConfigService } from '~/config/config.service';
import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';

const app = express();

app.get('/', (req, res) => {
  const id = req.query.id;
  const requestId = typeof id === 'string' ? id : 'not-provided';
  logger.info(`received request with id: ${requestId}`);

  res.send('Hello, World!');
});

const bootstrap = async (): Promise<void> => {
  const config = container.resolve(ConfigService);
  const database = container.resolve(DatabaseService);

  await database.connect();

  app.listen(config.get('PORT'), () => {
    logger.info(`server is running on port ${config.get('PORT')}`);
  });
};

void bootstrap().catch((error: unknown) => {
  logger.error('failed to initialize the API', error);
  process.exitCode = 1;
});
