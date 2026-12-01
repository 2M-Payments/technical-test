import { Router } from 'express';

import { HealthController } from '~/controllers/health.controller';
import { container } from '~/container';
import { HealthService } from '~/services/health/health.service';

const healthController = new HealthController(container.resolve(HealthService));

export const healthRouter = Router();

healthRouter.get('/health', healthController.check.bind(healthController));
