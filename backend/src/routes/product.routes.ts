import { Router } from 'express';
import { container } from 'tsyringe';

import { ProductController } from '~/controllers/product.controller';
import {
  createManyProductsDto,
  createProductDto,
  deleteManyProductsDto,
  paginateProductsQueryDto,
  productParamsDto,
  updateProductDto,
} from '~/dtos/product.dto';
import { requireAuthentication } from '~/middlewares/auth.middleware';
import { createValidator } from '~/middlewares/validator.middleware';

const productController = container.resolve(ProductController);

const validateCreateProduct = createValidator(createProductDto);
const validateCreateManyProducts = createValidator(createManyProductsDto);
const validateDeleteManyProducts = createValidator(deleteManyProductsDto);
const validateProductParams = createValidator(productParamsDto, 'params');
const validatePaginationQuery = createValidator(
  paginateProductsQueryDto,
  'query',
);
const validateUpdateProduct = createValidator(updateProductDto);

export const productRouter = Router();

productRouter.get(
  '/products',
  requireAuthentication,
  validatePaginationQuery,
  productController.paginate.bind(productController),
);
productRouter.post(
  '/products',
  requireAuthentication,
  validateCreateProduct,
  productController.create.bind(productController),
);
productRouter.post(
  '/products/bulk',
  requireAuthentication,
  validateCreateManyProducts,
  productController.createMany.bind(productController),
);
productRouter.get(
  '/products/:id',
  requireAuthentication,
  validateProductParams,
  productController.findById.bind(productController),
);
productRouter.patch(
  '/products/:id',
  requireAuthentication,
  validateProductParams,
  validateUpdateProduct,
  productController.update.bind(productController),
);
productRouter.delete(
  '/products/bulk',
  requireAuthentication,
  validateDeleteManyProducts,
  productController.removeMany.bind(productController),
);
productRouter.delete(
  '/products/:id',
  requireAuthentication,
  validateProductParams,
  productController.remove.bind(productController),
);
