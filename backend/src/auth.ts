import { betterAuth } from 'better-auth';
import { createPool } from 'mysql2/promise';

import { ConfigService } from '~/config/config.service';

const config = new ConfigService();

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
  database: authDatabase,
  user: {
    modelName: 'users',
  },
  account: {
    modelName: 'accounts',
  },
  session: {
    modelName: 'sessions',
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
