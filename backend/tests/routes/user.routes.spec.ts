import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const requireAuthentication = {};
  const validator = {};
  const controller = {
    add: rs.fn(),
    findAll: rs.fn(),
    remove: rs.fn(),
    updateMe: rs.fn(),
  };

  return {
    controller,
    createValidator: rs.fn().mockReturnValue(validator),
    delete: rs.fn(),
    get: rs.fn(),
    patch: rs.fn(),
    post: rs.fn(),
    requireAuthentication,
    resolve: rs.fn().mockReturnValue(controller),
    validator,
  };
});

rs.mock('express', () => ({
  Router: () => ({
    delete: mocks.delete,
    get: mocks.get,
    patch: mocks.patch,
    post: mocks.post,
  }),
}));
rs.mock('tsyringe', () => ({ container: { resolve: mocks.resolve } }));
rs.mock('~/controllers/user.controller', () => ({
  UserController: class UserController {},
}));
rs.mock('~/controllers/user-locality.controller', () => ({
  UserLocalityController: class UserLocalityController {},
}));
rs.mock('~/middlewares/auth.middleware', () => ({
  requireAuthentication: mocks.requireAuthentication,
}));
rs.mock('~/middlewares/validator.middleware', () => ({
  createValidator: mocks.createValidator,
}));

import { userRouter } from '~/routes/user.routes';

describe('userRouter', () => {
  it('protects the user locality endpoints', () => {
    expect(userRouter).toEqual({
      delete: mocks.delete,
      get: mocks.get,
      patch: mocks.patch,
      post: mocks.post,
    });
    expect(mocks.get).toHaveBeenCalledWith(
      '/users/me/localities',
      mocks.requireAuthentication,
      expect.any(Function),
    );

    expect(mocks.patch).toHaveBeenCalledWith(
      '/users/me',
      mocks.requireAuthentication,
      mocks.validator,
      expect.any(Function),
    );

    for (const method of [mocks.post, mocks.delete]) {
      expect(method).toHaveBeenCalledWith(
        '/users/me/localities',
        mocks.requireAuthentication,
        mocks.validator,
        expect.any(Function),
      );
    }
  });
});
