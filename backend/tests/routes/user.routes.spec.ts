import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const requireAuthentication = {};
  const validator = {};
  const controller = { replace: rs.fn() };

  return {
    controller,
    createValidator: rs.fn().mockReturnValue(validator),
    put: rs.fn(),
    requireAuthentication,
    resolve: rs.fn().mockReturnValue(controller),
    validator,
  };
});

rs.mock('express', () => ({
  Router: () => ({ put: mocks.put }),
}));
rs.mock('tsyringe', () => ({ container: { resolve: mocks.resolve } }));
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
  it('protects the locality update endpoint', () => {
    expect(userRouter).toEqual({ put: mocks.put });
    expect(mocks.put).toHaveBeenCalledWith(
      '/users/me/localities',
      mocks.requireAuthentication,
      mocks.validator,
      expect.any(Function),
    );
  });
});
