import 'reflect-metadata';
import { beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  updateUser: rs.fn(),
}));

rs.mock('@rsbuild/core', () => ({
  logger: { error: rs.fn(), info: rs.fn() },
}));
rs.mock('~/auth', () => ({
  auth: {
    $context: Promise.resolve({
      internalAdapter: { updateUser: mocks.updateUser },
    }),
  },
}));

import { UserService } from '~/services/users/user.service';

describe('UserService', () => {
  beforeEach(() => {
    mocks.updateUser.mockReset();
  });

  it('updates the user through Better Auth', async () => {
    const user = { id: 'user-1', name: 'Ada' };
    mocks.updateUser.mockResolvedValue(user);

    await expect(
      new UserService().update('user-1', { name: 'Ada' }),
    ).resolves.toBe(user);
    expect(mocks.updateUser).toHaveBeenCalledWith('user-1', { name: 'Ada' });
  });

  it('returns null when the user does not exist', async () => {
    mocks.updateUser.mockResolvedValue(null);

    await expect(
      new UserService().update('missing', { name: 'Ada' }),
    ).resolves.toBeNull();
  });

  it('returns null when the update fails', async () => {
    mocks.updateUser.mockRejectedValue(new Error('database down'));

    await expect(
      new UserService().update('user-1', { name: 'Ada' }),
    ).resolves.toBeNull();
  });
});
