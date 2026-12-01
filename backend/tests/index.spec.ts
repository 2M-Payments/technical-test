import { describe, expect, it } from '@rstest/core';
import { environmentSchema } from '../src/config';
import { createSeedUsers } from '../src/database/factories/user.factory';

describe('environment schema', () => {
  it('applies safe defaults', () => {
    expect(environmentSchema.parse({})).toMatchObject({
      PORT: 3000,
      DB_HOST: 'localhost',
      DB_PORT: 3306,
    });
  });

  it('rejects invalid port values', () => {
    expect(environmentSchema.safeParse({ PORT: 0 }).success).toBe(false);
  });
});

describe('user seed', () => {
  it('creates deterministic users with distinct e-mail addresses', () => {
    const users = createSeedUsers();
    const emails = users.map(({ email }) => email);

    expect(users).toHaveLength(10);
    expect(new Set(emails).size).toBe(users.length);
    expect(createSeedUsers()).toEqual(users);
  });
});
