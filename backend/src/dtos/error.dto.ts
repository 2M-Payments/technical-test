export type { ErrorResponseDto } from '~/types/api';

/**
 * @openapi
 * components:
 *   schemas:
 *     ErrorResponse:
 *       type: object
 *       required: [message]
 *       properties:
 *         status:
 *           type: integer
 *         message:
 *           type: string
 *         issues:
 *           type: array
 *           items:
 *             type: object
 */
