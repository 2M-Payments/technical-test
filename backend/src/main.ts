import 'reflect-metadata';
import express, { json } from 'express';
import { logger } from '@rsbuild/core';
import { container } from 'tsyringe';

import { ConfigService } from '~/config/config.service';
import { DatabaseService } from '~/database/database.service';
import { authRouter, routes } from '~/routes';
import { createCorsMiddleware } from '~/middlewares/cors.middleware';
import { errorMiddleware } from '~/middlewares/error.middleware';

const app = express();
const config = container.resolve(ConfigService);

app.use(createCorsMiddleware(config.get('TRUSTED_ORIGINS')));
app.use('/api/auth', authRouter);
app.use(json());
app.use(routes);
app.use(errorMiddleware);

const bootstrap = async (): Promise<void> => {
  const database = container.resolve(DatabaseService);

  await database.connect();

  app.listen(config.get('PORT'), () => {
    logger.info(`Server is running on port ${config.get('PORT')}`);
  });
};

bootstrap();
