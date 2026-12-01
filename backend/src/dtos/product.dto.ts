import { z } from 'zod';

export const createProductDto = z.object({
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().max(65535).nullable().optional(),
  price: z.coerce.number().positive().max(99_999_999.99),
  status: z.string().trim().min(1).max(50).optional(),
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
