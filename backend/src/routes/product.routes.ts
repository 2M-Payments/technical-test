import { createBodyValidator, createParamsValidator } from '@nathan3boss/exval';
import { createZodAdapter } from '@nathan3boss/exval/zod';
import { Router } from 'express';

import { ProductController } from '~/controllers/product.controller';
import { container } from '~/container';
import {
  createProductDto,
  productParamsDto,
  updateProductDto,
} from '~/dtos/product.dto';

const productController = container.resolve(ProductController);

const validateCreateProduct = createBodyValidator(
  createZodAdapter(createProductDto),
);
const validateProductParams = createParamsValidator(
  createZodAdapter(productParamsDto),
);
const validateUpdateProduct = createBodyValidator(
  createZodAdapter(updateProductDto),
);

export const productRouter = Router();

productRouter.get(
  '/products',
  productController.findAll.bind(productController),
);
productRouter.post(
  '/products',
  validateCreateProduct,
  productController.create.bind(productController),
);
productRouter.get(
  '/products/:id',
  validateProductParams,
  productController.findById,
);
productRouter.patch(
  '/products/:id',
  validateProductParams,
  validateUpdateProduct,
  productController.update.bind(productController),
);
productRouter.delete(
  '/products/:id',
  validateProductParams,
  productController.remove.bind(productController),
);
