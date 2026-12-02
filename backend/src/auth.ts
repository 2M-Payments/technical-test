import { betterAuth } from 'better-auth';
import { createPool } from 'mysql2/promise';

import { ConfigService } from '~/config/config.service';

const config = new ConfigService();

/** Maximum session lifetime in seconds (30 minutes). */
export const SESSION_EXPIRES_IN = 60 * 30;

export const authDatabase = createPool({
  host: config.get('DB_HOST'),
  port: config.get('DB_PORT'),
  user: config.get('DB_USERNAME'),
  password: config.get('DB_PASSWORD'),
  database: config.get('DB_DATABASE'),
  timezone: 'Z',
});

export const auth = betterAuth({
  appName: 'Technical Test API',
  baseURL: config.get('BETTER_AUTH_URL'),
  secret: config.get('BETTER_AUTH_SECRET'),
  trustedOrigins: config.get('TRUSTED_ORIGINS'),
  database: authDatabase,
  user: {
    modelName: 'users',
  },
  account: {
    modelName: 'accounts',
  },
  session: {
    modelName: 'sessions',
    expiresIn: SESSION_EXPIRES_IN,
    // Do not extend the session on activity, so it never outlives 30 minutes.
    disableSessionRefresh: true,
  },
  token: {
    modelName: 'tokens',
  },
  verification: {
    modelName: 'verifications',
  },
  emailAndPassword: {
    enabled: true,
  },
});
