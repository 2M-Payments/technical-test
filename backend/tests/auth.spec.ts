import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  auth: {},
  betterAuth: rs.fn(),
  createPool: rs.fn(),
  get: rs.fn(),
  pool: {},
}));

rs.mock('better-auth', () => ({ betterAuth: mocks.betterAuth }));
rs.mock('mysql2/promise', () => ({ createPool: mocks.createPool }));
rs.mock('~/config/config.service', () => ({
  ConfigService: class ConfigService {
    get = mocks.get;
  },
}));

describe('Better Auth configuration', () => {
  it('uses the application MySQL database with e-mail and password authentication', async () => {
    const values = {
      BETTER_AUTH_SECRET: 'a-32-character-secret-for-tests!',
      BETTER_AUTH_URL: 'http://localhost:3000',
      DB_DATABASE: 'technical_test',
      DB_HOST: 'database.internal',
      DB_PASSWORD: 'secret',
      DB_PORT: 3307,
      DB_USERNAME: 'app_user',
      TRUSTED_ORIGINS: ['http://localhost:5173'],
    };
    mocks.get.mockImplementation(
      (key: keyof typeof values): (typeof values)[keyof typeof values] =>
        values[key],
    );
    mocks.createPool.mockReturnValue(mocks.pool);
    mocks.betterAuth.mockReturnValue(mocks.auth);

    const { auth } = await import('~/auth');

    expect(auth).toBe(mocks.auth);
    expect(mocks.createPool).toHaveBeenCalledWith({
      host: 'database.internal',
      port: 3307,
      user: 'app_user',
      password: 'secret',
      database: 'technical_test',
      timezone: 'Z',
    });
    expect(mocks.betterAuth).toHaveBeenCalledWith(
      expect.objectContaining({
        appName: 'Technical Test API',
        baseURL: 'http://localhost:3000',
        secret: 'a-32-character-secret-for-tests!',
        trustedOrigins: ['http://localhost:5173'],
        database: mocks.pool,
        emailAndPassword: { enabled: true },
        session: expect.objectContaining({
          expiresIn: 1800,
          disableSessionRefresh: true,
        }),
      }),
    );
  });
});
