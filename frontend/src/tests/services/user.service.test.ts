import { describe, expect, it, rs } from '@rstest/core';

const api = rs.hoisted(() => ({ patch: rs.fn() }));

rs.mock('~/services/api', () => ({ api }));

import { userService } from '~/services/user.service';

describe('userService', () => {
  it('updates the signed-in user', async () => {
    const user = { id: 'user-1', name: 'Ada' };
    api.patch.mockResolvedValue({ data: user });

    await expect(userService.updateMe({ name: 'Ada' })).resolves.toBe(user);
    expect(api.patch).toHaveBeenCalledWith('/users/me', { name: 'Ada' });
  });
});
