import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const bodyMiddleware = {};
  const create = rs.fn();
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
  const update = rs.fn();
  const controller = { create, findById, paginate, remove, update };
  const resolve = rs.fn().mockReturnValue(controller);

  return {
    bodyMiddleware,
    create,
    createValidator,
    deleteProduct,
    findById,
    get,
    paramsMiddleware,
    paginate,
    patch,
    post,
    remove,
    resolve,
    update,
  };
});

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
  it('validates product input before calling the resolved controller', () => {
    expect(productRouter).toEqual({
      delete: mocks.deleteProduct,
      get: mocks.get,
      patch: mocks.patch,
      post: mocks.post,
    });
    expect(mocks.resolve).toHaveBeenCalledOnce();
    expect(mocks.createValidator).toHaveBeenCalledTimes(4);
    expect(mocks.get).toHaveBeenCalledWith(
      '/products',
      expect.any(Object),
      expect.any(Function),
    );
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
