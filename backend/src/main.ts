import 'reflect-metadata';
import { configure } from '@nathan3boss/exval';
import express, { json } from 'express';
import { logger } from '@rsbuild/core';
import { container } from 'tsyringe';

import { ConfigService } from '~/config/config.service';
import { DatabaseService } from '~/database/database.service';
import { authRouter, routes } from '~/routes';
import { errorMiddleware } from '~/middlewares/error.middleware';

configure({ validationMessage: 'Fields are required.' });

const app = express();

app.use('/api/auth', authRouter);
app.use(json());
app.use(routes);
app.use(errorMiddleware);

const bootstrap = async (): Promise<void> => {
  const config = container.resolve(ConfigService);
  const database = container.resolve(DatabaseService);

  await database.connect();

  app.listen(config.get('PORT'), () => {
    logger.info(`Server is running on port ${config.get('PORT')}`);
  });
};

bootstrap();
