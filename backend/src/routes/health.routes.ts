import { Router } from 'express';

import { HealthController } from '~/controllers/health.controller';
import { container } from '~/container';
import { HealthService } from '~/services/health/health.service';

const healthController = new HealthController(container.resolve(HealthService));

export const healthRouter = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Check the API health
 *     responses:
 *       200:
 *         description: API is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [status]
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *       503:
 *         description: One or more health indicators are unavailable
 */
healthRouter.get('/health', healthController.check);
