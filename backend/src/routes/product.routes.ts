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
  validatePaginationQuery,
  productController.paginate.bind(productController),
);
productRouter.post(
  '/products',
  validateCreateProduct,
  productController.create.bind(productController),
);
productRouter.post(
  '/products/bulk',
  validateCreateManyProducts,
  productController.createMany.bind(productController),
);
productRouter.get(
  '/products/:id',
  validateProductParams,
  productController.findById.bind(productController),
);
productRouter.patch(
  '/products/:id',
  validateProductParams,
  validateUpdateProduct,
  productController.update.bind(productController),
);
productRouter.delete(
  '/products/bulk',
  validateDeleteManyProducts,
  productController.removeMany.bind(productController),
);
productRouter.delete(
  '/products/:id',
  validateProductParams,
  productController.remove.bind(productController),
);
