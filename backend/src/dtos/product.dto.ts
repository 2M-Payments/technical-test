import { z } from 'zod';

export type ProductDto = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
};

/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required: [id, name, description, price, enabled, createdAt, updatedAt]
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 150
 *           example: Wireless headphones
 *         description:
 *           type: string
 *           nullable: true
 *           example: Noise-cancelling over-ear headphones
 *         price:
 *           type: number
 *           format: double
 *           example: 299.9
 *         enabled:
 *           type: boolean
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     ProductCollection:
 *       type: array
 *       items:
 *         $ref: '#/components/schemas/Product'
 *     ProductInput:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 150
 *         description:
 *           type: string
 *           maxLength: 65535
 *         price:
 *           type: number
 *           format: double
 *           exclusiveMinimum: 0
 *           maximum: 99999999.99
 *         enabled:
 *           type: boolean
 *           default: true
 *     CreateProductInput:
 *       allOf:
 *         - $ref: '#/components/schemas/ProductInput'
 *         - type: object
 *           required: [name, price]
 *     UpdateProductInput:
 *       allOf:
 *         - $ref: '#/components/schemas/ProductInput'
 *         - type: object
 *           minProperties: 1
 *   parameters:
 *     ProductId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *         minimum: 1
 */
export const createProductDto = z.object({
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().max(65535).optional(),
  price: z.coerce.number().positive().max(99_999_999.99),
  enabled: z.boolean().default(true).optional(),
});

export const updateProductDto = createProductDto
  .partial()
  .refine(
    (product) => Object.keys(product).length > 0,
    'At least one product field is required.',
  );

export const productParamsDto = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateProductDto = z.infer<typeof createProductDto>;
export type UpdateProductDto = z.infer<typeof updateProductDto>;
export type ProductParamsDto = z.infer<typeof productParamsDto>;
