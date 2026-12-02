import { Router } from 'express';
import { container } from 'tsyringe';

import { HealthController } from '~/controllers/health.controller';
import { HealthService } from '~/services/health/health.service';

const healthController = new HealthController(container.resolve(HealthService));

export const healthRouter = Router();

healthRouter.get('/health', healthController.check.bind(healthController));
