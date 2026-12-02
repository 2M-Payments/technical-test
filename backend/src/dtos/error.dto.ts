export type ErrorResponseDto = {
  message: string;
  status?: number;
  issues?: Record<string, unknown>[];
};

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
 *           example: 404
 *         message:
 *           type: string
 *           example: Product not found.
 *         issues:
 *           type: array
 *           items:
 *             type: object
 */
