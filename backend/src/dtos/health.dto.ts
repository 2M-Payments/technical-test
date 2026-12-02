export type { HealthReport } from '~/types/api';

/**
 * @openapi
 * components:
 *   schemas:
 *     HealthReport:
 *       type: object
 *       required: [status]
 *       properties:
 *         status:
 *           type: string
 *           enum: [ok]
 */
