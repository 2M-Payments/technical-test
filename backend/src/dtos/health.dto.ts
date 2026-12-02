export type { HealthReport } from '~/types/api';

/**
 * @openapi
 * components:
 *   schemas:
 *     HealthReport:
 *       type: object
 *       required: [status]
 *       example:
 *         status: ok
 *       properties:
 *         status:
 *           type: string
 *           enum: [ok]
 */
