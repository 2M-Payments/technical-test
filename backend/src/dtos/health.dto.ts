export type HealthReport = {
  status: 'ok';
};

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
