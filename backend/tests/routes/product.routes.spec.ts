import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const bodyMiddleware = {};
  const create = rs.fn();
  const createBodyValidator = rs.fn().mockReturnValue(bodyMiddleware);
  const createParamsValidator = rs.fn().mockReturnValue({});
  const createZodAdapter = rs.fn().mockReturnValue({});
  const deleteProduct = rs.fn();
  const findAll = rs.fn();
  const findById = rs.fn();
  const get = rs.fn();
  const paramsMiddleware = {};
  const patch = rs.fn();
  const post = rs.fn();
  const remove = rs.fn();
  const update = rs.fn();
  const controller = { create, findAll, findById, remove, update };
  const resolve = rs.fn().mockReturnValue(controller);

  return {
    bodyMiddleware,
    create,
    createBodyValidator,
    createParamsValidator,
    createZodAdapter,
    deleteProduct,
    findAll,
    findById,
    get,
    paramsMiddleware,
    patch,
    post,
    remove,
    resolve,
    update,
  };
});

rs.mock('@nathan3boss/exval', () => ({
  createBodyValidator: mocks.createBodyValidator,
  createParamsValidator: mocks.createParamsValidator,
}));
rs.mock('@nathan3boss/exval/zod', () => ({
  createZodAdapter: mocks.createZodAdapter,
}));
rs.mock('express', () => ({
  Router: () => ({
    delete: mocks.deleteProduct,
    get: mocks.get,
    patch: mocks.patch,
    post: mocks.post,
  }),
}));
rs.mock('tsyringe', () => ({ container: { resolve: mocks.resolve } }));
rs.mock('~/controllers/product.controller', () => ({
  ProductController: class ProductController {},
}));

import { productRouter } from '~/routes/product.routes';

describe('productRouter', () => {
  it('validates product input before calling the resolved controller', () => {
    expect(productRouter).toEqual({
      delete: mocks.deleteProduct,
      get: mocks.get,
      patch: mocks.patch,
      post: mocks.post,
    });
    expect(mocks.resolve).toHaveBeenCalledOnce();
    expect(mocks.createBodyValidator).toHaveBeenCalledTimes(2);
    expect(mocks.createParamsValidator).toHaveBeenCalledTimes(1);
    expect(mocks.get).toHaveBeenCalledWith('/products', expect.any(Function));
    expect(mocks.post).toHaveBeenCalledWith(
      '/products',
      mocks.bodyMiddleware,
      expect.any(Function),
    );
    expect(mocks.get).toHaveBeenCalledWith(
      '/products/:id',
      expect.any(Object),
      expect.any(Function),
    );
    expect(mocks.patch).toHaveBeenCalledWith(
      '/products/:id',
      expect.any(Object),
      mocks.bodyMiddleware,
      expect.any(Function),
    );
    expect(mocks.deleteProduct).toHaveBeenCalledWith(
      '/products/:id',
      expect.any(Object),
      expect.any(Function),
    );
  });
});
