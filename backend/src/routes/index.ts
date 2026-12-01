import { Router } from 'express';

import { authRouter } from '~/routes/auth.routes';
import { documentationRouter } from '~/routes/docs.routes';
import { healthRouter } from '~/routes/health.routes';

export { authRouter };

export const routes = Router();

routes.use('/api', documentationRouter);
routes.use(healthRouter);
