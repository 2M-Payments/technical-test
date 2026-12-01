import 'reflect-metadata';
import express, { json } from 'express';
import { logger } from '@rsbuild/core';
import { ConfigService } from '~/config/config.service';
import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';
import { authRouter, routes } from '~/routes';

const app = express();

app.use('/api/auth', authRouter);
app.use(json());
app.use(routes);

const bootstrap = async (): Promise<void> => {
  const config = container.resolve(ConfigService);
  const database = container.resolve(DatabaseService);

  await database.connect();

  app.listen(config.get('PORT'), () => {
    logger.info(`server is running on port ${config.get('PORT')}`);
  });
};

bootstrap();
