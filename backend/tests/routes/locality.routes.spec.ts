import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const requireAuthentication = {};
  const createValidator = rs.fn(() => ({}));
  const controller = {
    create: rs.fn(),
    findAll: rs.fn(),
    findById: rs.fn(),
    remove: rs.fn(),
    update: rs.fn(),
  };

  return {
    requireAuthentication,
    controller,
    createValidator,
    delete: rs.fn(),
    get: rs.fn(),
    patch: rs.fn(),
    post: rs.fn(),
    resolve: rs.fn().mockReturnValue(controller),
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
    delete: mocks.delete,
    get: mocks.get,
    patch: mocks.patch,
    post: mocks.post,
  }),
}));
rs.mock('tsyringe', () => ({ container: { resolve: mocks.resolve } }));
rs.mock('~/controllers/locality.controller', () => ({
  LocalityController: class LocalityController {},
}));

import { localityRouter } from '~/routes/locality.routes';

describe('localityRouter', () => {
  it('registers all locality CRUD endpoints behind authentication', () => {
    expect(localityRouter).toEqual({
      delete: mocks.delete,
      get: mocks.get,
      patch: mocks.patch,
      post: mocks.post,
    });
    expect(mocks.createValidator).toHaveBeenCalledTimes(3);
    expect(mocks.get).toHaveBeenCalledWith(
      '/localities',
      mocks.requireAuthentication,
      expect.any(Function),
    );
    expect(mocks.post).toHaveBeenCalledWith(
      '/localities',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Function),
    );
    expect(mocks.get).toHaveBeenCalledWith(
      '/localities/:id',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Function),
    );
    expect(mocks.patch).toHaveBeenCalledWith(
      '/localities/:id',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Object),
      expect.any(Function),
    );
    expect(mocks.delete).toHaveBeenCalledWith(
      '/localities/:id',
      mocks.requireAuthentication,
      expect.any(Object),
      expect.any(Function),
    );
  });
});
