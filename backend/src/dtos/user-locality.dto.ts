import { z } from 'zod';

/**
 * @openapi
 * components:
 *   schemas:
 *     UserLocalityIdsInput:
 *       type: object
 *       required: [localityIds]
 *       example:
 *         localityIds: [1, 2]
 *       properties:
 *         localityIds:
 *           type: array
 *           minItems: 1
 *           maxItems: 100
 *           items:
 *             type: integer
 *             minimum: 1
 *     UserLocalityIdsResponse:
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
export const userLocalityIdsDto = z.object({
  localityIds: z
    .array(z.coerce.number().int().positive())
    .min(1)
    .max(100)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      'Locality IDs must be unique.',
    ),
});
