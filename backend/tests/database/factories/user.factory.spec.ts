import { describe, expect, it } from '@rstest/core';

import { createSeedUsers } from '~/database/factories/user.factory';

describe('user seed', () => {
  it('creates deterministic users with distinct e-mail addresses', () => {
    const users = createSeedUsers();
    const emails = users.map(({ email }) => email);

    expect(users).toHaveLength(10);
    expect(new Set(emails).size).toBe(users.length);
    expect(createSeedUsers()).toEqual(users);
  });
});
