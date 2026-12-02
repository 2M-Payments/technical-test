import { z } from 'zod';

/**
 * @openapi
 * components:
 *   schemas:
 *     Locality:
 *       type: object
 *       required: [id, name, createdAt, updatedAt]
 *       example:
 *         id: 1
 *         name: São Paulo
 *         createdAt: '2026-12-02T12:00:00.000Z'
 *         updatedAt: '2026-12-02T12:00:00.000Z'
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 150
 *           example: São Paulo
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     LocalityInput:
 *       type: object
 *       required: [name]
 *       example:
 *         name: São Paulo
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 150
 *     LocalityCollection:
 *       type: array
 *       items:
 *         $ref: '#/components/schemas/Locality'
 *       example:
 *         - id: 1
 *           name: São Paulo
 *           createdAt: '2026-12-02T12:00:00.000Z'
 *           updatedAt: '2026-12-02T12:00:00.000Z'
 *     UpdateLocalityInput:
 *       type: object
 *       minProperties: 1
 *       example:
 *         name: São Paulo - SP
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 150
 *   parameters:
 *     LocalityId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *         minimum: 1
 */
export const createLocalityDto = z.object({
  name: z.string().trim().min(1).max(150),
});

export const updateLocalityDto = createLocalityDto
  .partial()
  .refine(
    (locality) => Object.keys(locality).length > 0,
    'At least one locality field is required.',
  );

export const localityParamsDto = z.object({
  id: z.coerce.number().int().positive(),
});
