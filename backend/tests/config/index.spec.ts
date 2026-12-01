import { describe, expect, it } from '@rstest/core';

import { environmentSchema } from '~/config';

describe('environment schema', () => {
  it('applies safe defaults', () => {
    expect(environmentSchema.parse({ DB_PASSWORD: 'secret' })).toMatchObject({
      PORT: 3000,
      DB_HOST: 'localhost',
      DB_PORT: 3306,
    });
  });

  it('rejects invalid port values', () => {
    expect(environmentSchema.safeParse({ PORT: 0 }).success).toBe(false);
  });
});
