import { Router } from 'express';

import { authRouter } from '~/routes/auth.routes';
import { documentationRouter } from '~/routes/docs.routes';
import { healthRouter } from '~/routes/health.routes';
import { localityRouter } from '~/routes/locality.routes';
import { productRouter } from '~/routes/product.routes';
import { userRouter } from '~/routes/user.routes';

export { authRouter };

export const routes = Router();

routes.use('/api', documentationRouter);
routes.use('/api', productRouter);
routes.use('/api', localityRouter);
routes.use('/api', userRouter);
routes.use(healthRouter);
