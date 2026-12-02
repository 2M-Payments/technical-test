import { z } from 'zod';

/**
 * @openapi
 * components:
 *   schemas:
 *     UpdateUserLocalitiesInput:
 *       type: object
 *       required: [localityIds]
 *       example:
 *         localityIds: [1, 2]
 *       properties:
 *         localityIds:
 *           type: array
 *           maxItems: 100
 *           items:
 *             type: integer
 *             minimum: 1
 *     UpdateUserLocalitiesResponse:
 *       type: object
 *       required: [localityIds]
 *       example:
 *         localityIds: [1, 2]
 *       properties:
 *         localityIds:
 *           type: array
 *           items:
 *             type: integer
 *             minimum: 1
 */
export const updateUserLocalitiesDto = z.object({
  localityIds: z
    .array(z.coerce.number().int().positive())
    .max(100)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      'Locality IDs must be unique.',
    ),
});
