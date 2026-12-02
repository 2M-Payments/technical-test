import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';

import { OpenApiController } from '~/controllers/openapi.controller';
import { openApiDocument } from '~/openapi';

const openApiController = new OpenApiController();

export const documentationRouter = Router();

documentationRouter.get('/openapi.json', openApiController.get);
documentationRouter.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument),
);
