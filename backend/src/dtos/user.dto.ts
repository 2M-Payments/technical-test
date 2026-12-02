import { z } from 'zod';

/**
 * @openapi
 * components:
 *   schemas:
 *     UpdateCurrentUserInput:
 *       type: object
 *       required: [name]
 *       additionalProperties: false
 *       example:
 *         name: Ada Lovelace
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 150
 */
export const updateCurrentUserDto = z.strictObject({
  name: z.string().trim().min(1).max(150),
});
