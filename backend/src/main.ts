import 'reflect-metadata';
import express, { json } from 'express';
import { logger } from '@rsbuild/core';
import { ConfigService } from '~/config/config.service';
import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';

const app = express();

app.use(json());

app.get('/', (req, res) => {
  const id = req.query.id;
  const requestId = typeof id === 'string' ? id : 'not-provided';
  logger.info(`received request with id: ${requestId}`);

  return res.send(', World!');
});

const bootstrap = async (): Promise<void> => {
  const config = container.resolve(ConfigService);
  const database = container.resolve(DatabaseService);

  await database.connect();

  app.listen(config.get('PORT'), () => {
    logger.info(`server is running on port ${config.get('PORT')}`);
  });
};

bootstrap();
