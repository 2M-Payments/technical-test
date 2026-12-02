import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const requireAuthentication = {};
  const bodyMiddleware = {};
  const create = rs.fn();
  const createMany = rs.fn();
  const createValidator = rs.fn((_: unknown, target?: string) => {
    if (target === 'params') {
      return {};
    }

    if (target === 'query') {
      return {};
    }

    return bodyMiddleware;
  });
  const deleteProduct = rs.fn();
  const findById = rs.fn();
  const get = rs.fn();
  const paramsMiddleware = {};
  const paginate = rs.fn();
  const patch = rs.fn();
  const post = rs.fn();
  const remove = rs.fn();
  const removeMany = rs.fn();
  const update = rs.fn();
  const controller = {
    create,
    createMany,
    findById,
    paginate,
    remove,
    removeMany,
    update,
  };
  const resolve = rs.fn().mockReturnValue(controller);

  return {
    requireAuthentication,
    bodyMiddleware,
    create,
    createMany,
    createValidator,
    deleteProduct,
    findById,
    get,
    paramsMiddleware,
    paginate,
    patch,
    post,
    remove,
    removeMany,
    resolve,
    update,
  };
});

rs.mock('~/middlewares/auth.middleware', () => ({
  requireAuthentication: mocks.requireAuthentication,
}));
rs.mock('~/middlewares/validator.middleware', () => ({
  createValidator: mocks.createValidator,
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
  it('authenticates and validates product input before calling the resolved controller', () => {
    expect(productRouter).toEqual({
      delete: mocks.deleteProduct,
      get: mocks.get,
      patch: mocks.patch,
      post: mocks.post,
    });
    expect(mocks.resolve).toHaveBeenCalledOnce();
    expect(mocks.createValidator).toHaveBeenCalledTimes(6);
    expect(mocks.get).toHaveBeenCalledWith(
      '/products',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Function),
    );
    expect(mocks.post).toHaveBeenCalledWith(
      '/products',
      mocks.requireAuthentication,
      mocks.bodyMiddleware,
      expect.any(Function),
    );
    expect(mocks.post).toHaveBeenCalledWith(
      '/products/bulk',
      mocks.requireAuthentication,
      mocks.bodyMiddleware,
      expect.any(Function),
    );
    expect(mocks.get).toHaveBeenCalledWith(
      '/products/:id',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Function),
    );
    expect(mocks.patch).toHaveBeenCalledWith(
      '/products/:id',
      mocks.requireAuthentication,
      expect.any(Object),
      mocks.bodyMiddleware,
      expect.any(Function),
    );
    expect(mocks.deleteProduct).toHaveBeenCalledWith(
      '/products/bulk',
      mocks.requireAuthentication,
      mocks.bodyMiddleware,
      expect.any(Function),
    );
    expect(mocks.deleteProduct).toHaveBeenCalledWith(
      '/products/:id',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Function),
    );
  });
});
