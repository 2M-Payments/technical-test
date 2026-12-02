import { z } from 'zod';

/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required: [id, name, description, price, enabled, createdAt, updatedAt]
 *       example:
 *         id: 1
 *         name: Wireless headphones
 *         description: Noise-cancelling over-ear headphones
 *         price: 299.9
 *         enabled: true
 *         createdAt: '2026-12-02T12:00:00.000Z'
 *         updatedAt: '2026-12-02T12:00:00.000Z'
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
 *     ProductPaginationMeta:
 *       type: object
 *       required: [page, limit, total, totalPages]
 *       example:
 *         page: 1
 *         limit: 20
 *         total: 1
 *         totalPages: 1
 *       properties:
 *         page:
 *           type: integer
 *           minimum: 1
 *         limit:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *         total:
 *           type: integer
 *           minimum: 0
 *         totalPages:
 *           type: integer
 *           minimum: 0
 *     PaginatedProducts:
 *       type: object
 *       required: [data, meta]
 *       example:
 *         data:
 *           - id: 1
 *             name: Wireless headphones
 *             description: Noise-cancelling over-ear headphones
 *             price: 299.9
 *             enabled: true
 *             createdAt: '2026-12-02T12:00:00.000Z'
 *             updatedAt: '2026-12-02T12:00:00.000Z'
 *         meta:
 *           page: 1
 *           limit: 20
 *           total: 1
 *           totalPages: 1
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Product'
 *         meta:
 *           $ref: '#/components/schemas/ProductPaginationMeta'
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
 *       example:
 *         name: Wireless headphones
 *         description: Noise-cancelling over-ear headphones
 *         price: 299.9
 *         enabled: true
 *     UpdateProductInput:
 *       allOf:
 *         - $ref: '#/components/schemas/ProductInput'
 *         - type: object
 *           minProperties: 1
 *       example:
 *         price: 279.9
 *     CreateManyProductsInput:
 *       type: object
 *       required: [products]
 *       example:
 *         products:
 *           - name: Wireless headphones
 *             price: 299.9
 *           - name: USB-C cable
 *             price: 29.9
 *       properties:
 *         products:
 *           type: array
 *           minItems: 1
 *           maxItems: 100
 *           items:
 *             $ref: '#/components/schemas/CreateProductInput'
 *     CreateManyProductsResponse:
 *       type: array
 *       items:
 *         $ref: '#/components/schemas/Product'
 *       example:
 *         - id: 1
 *           name: Wireless headphones
 *           description: null
 *           price: 299.9
 *           enabled: true
 *           createdAt: '2026-12-02T12:00:00.000Z'
 *           updatedAt: '2026-12-02T12:00:00.000Z'
 *     DeleteManyProductsInput:
 *       type: object
 *       required: [ids]
 *       example:
 *         ids: [1, 2]
 *       properties:
 *         ids:
 *           type: array
 *           minItems: 1
 *           maxItems: 100
 *           items:
 *             type: integer
 *             minimum: 1
 *     DeleteManyProductsResponse:
 *       type: object
 *       required: [deleted]
 *       example:
 *         deleted: 2
 *       properties:
 *         deleted:
 *           type: integer
 *           minimum: 0
 *   parameters:
 *     ProductId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *         minimum: 1
 *     ProductPage:
 *       in: query
 *       name: page
 *       schema:
 *         type: integer
 *         minimum: 1
 *         default: 1
 *     ProductLimit:
 *       in: query
 *       name: limit
 *       schema:
 *         type: integer
 *         minimum: 1
 *         maximum: 100
 *         default: 20
 *     ProductSearch:
 *       in: query
 *       name: search
 *       schema:
 *         type: string
 *         minLength: 1
 *         maxLength: 150
 *     ProductSortBy:
 *       in: query
 *       name: sortBy
 *       schema:
 *         type: string
 *         enum: [createdAt, updatedAt, name, price, enabled]
 *         default: createdAt
 *     ProductSortOrder:
 *       in: query
 *       name: sortOrder
 *       schema:
 *         type: string
 *         enum: [ASC, DESC]
 *         default: DESC
 */
export const createProductDto = z.object({
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().max(65535).optional(),
  price: z.coerce.number().positive().max(99_999_999.99),
  enabled: z.boolean().default(true).optional(),
});

export const createManyProductsDto = z.object({
  products: z.array(createProductDto).min(1).max(100),
});

export const deleteManyProductsDto = z.object({
  ids: z.array(z.coerce.number().int().positive()).min(1).max(100),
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

export const paginateProductsQueryDto = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  search: z.string().min(1).max(150).optional(),
  sortBy: z
    .enum(['createdAt', 'updatedAt', 'name', 'price', 'enabled'])
    .default('createdAt'),
  sortOrder: z.enum(['ASC', 'DESC']).default('DESC'),
});
