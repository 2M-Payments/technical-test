import 'reflect-metadata';
import { configure } from '@nathan3boss/exval';
import express, { json } from 'express';
import { logger } from '@rsbuild/core';

import { ConfigService } from '~/config/config.service';
import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';
import { authRouter, routes } from '~/routes';
import { errorMiddleware } from '~/middlewares/error.middleware';

configure({ validationMessage: 'Dados inválidos.' });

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
    logger.info(`server is running on port ${config.get('PORT')}`);
  });
};

bootstrap();
