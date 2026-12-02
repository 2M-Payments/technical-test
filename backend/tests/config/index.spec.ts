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
      TRUSTED_ORIGINS: [],
    });
  });

  it('parses trusted origins from a comma-separated list', () => {
    expect(
      environmentSchema.parse({
        DB_PASSWORD: 'secret',
        BETTER_AUTH_SECRET: 'a-32-character-secret-for-tests!',
        BETTER_AUTH_URL: 'http://localhost:3000',
        TRUSTED_ORIGINS: 'http://localhost:5173, https://app.example.com',
      }).TRUSTED_ORIGINS,
    ).toEqual(['http://localhost:5173', 'https://app.example.com']);
  });

  it('rejects trusted origins that are not URLs', () => {
    expect(
      environmentSchema.safeParse({
        DB_PASSWORD: 'secret',
        BETTER_AUTH_SECRET: 'a-32-character-secret-for-tests!',
        BETTER_AUTH_URL: 'http://localhost:3000',
        TRUSTED_ORIGINS: 'not-a-url',
      }).success,
    ).toBe(false);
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
