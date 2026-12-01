import { describe, expect, it } from '@rstest/core';

import { environmentSchema } from '~/config';

describe('environment schema', () => {
  it('applies safe defaults', () => {
    expect(
      environmentSchema.parse({
        DB_PASSWORD: 'secret',
        BETTER_AUTH_SECRET: 'a-32-character-secret-for-tests!',
        BETTER_AUTH_URL: 'http://localhost:3000',
      }),
    ).toMatchObject({
      PORT: 3000,
      DB_HOST: 'localhost',
      DB_PORT: 3306,
    });
  });

  it('rejects invalid port values', () => {
    expect(
      environmentSchema.safeParse({
        PORT: 0,
        DB_PASSWORD: 'secret',
        BETTER_AUTH_SECRET: 'a-32-character-secret-for-tests!',
        BETTER_AUTH_URL: 'http://localhost:3000',
      }).success,
    ).toBe(false);
  });

  it('requires the Better Auth URL and secret', () => {
    expect(environmentSchema.safeParse({ DB_PASSWORD: 'secret' }).success).toBe(
      false,
    );
  });
});
