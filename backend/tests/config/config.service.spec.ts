import 'reflect-metadata';
import { afterEach, describe, expect, it, rs } from '@rstest/core';

import { ConfigService } from '~/config/config.service';

afterEach(() => {
  rs.unstubAllEnvs();
});

describe('ConfigService', () => {
  it('returns validated environment values by key', () => {
    rs.stubEnv('PORT', '4300');
    rs.stubEnv('DB_HOST', 'database.internal');
    rs.stubEnv('DB_PORT', '3307');
    rs.stubEnv('DB_PASSWORD', 'secret');
    rs.stubEnv('BETTER_AUTH_SECRET', 'a-32-character-secret-for-tests!');
    rs.stubEnv('BETTER_AUTH_URL', 'http://localhost:3000');

    const config = new ConfigService();

    expect(config.get('PORT')).toBe(4300);
    expect(config.get('DB_HOST')).toBe('database.internal');
    expect(config.get('DB_PORT')).toBe(3307);
  });

  it('throws when an environment value is invalid', () => {
    rs.stubEnv('PORT', 'not-a-port');
    rs.stubEnv('DB_PASSWORD', 'secret');
    rs.stubEnv('BETTER_AUTH_SECRET', 'a-32-character-secret-for-tests!');
    rs.stubEnv('BETTER_AUTH_URL', 'http://localhost:3000');

    expect(() => new ConfigService()).toThrow('Invalid environment variables');
  });
});
