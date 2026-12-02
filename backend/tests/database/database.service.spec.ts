import 'reflect-metadata';
import { afterEach, describe, expect, it, rs } from '@rstest/core';

rs.mock('typeorm', () => {
  const entityDecorator = (): (() => undefined) => () => undefined;

  return {
    Column: entityDecorator,
    CreateDateColumn: entityDecorator,
    DataSource: class {
      isInitialized = false;

      constructor(readonly options: unknown) {}
    },
    Entity: entityDecorator,
    Index: entityDecorator,
    PrimaryGeneratedColumn: entityDecorator,
    PrimaryColumn: entityDecorator,
    Table: class {},
    UpdateDateColumn: entityDecorator,
  };
});

import { ConfigService } from '~/config/config.service';
import { DatabaseService } from '~/database/database.service';

afterEach(() => {
  rs.unstubAllEnvs();
});

describe('DatabaseService', () => {
  it('creates a MySQL data source from the injected configuration', () => {
    rs.stubEnv('DB_HOST', 'database.internal');
    rs.stubEnv('DB_PORT', '3307');
    rs.stubEnv('DB_USERNAME', 'app_user');
    rs.stubEnv('DB_PASSWORD', 'secret');
    rs.stubEnv('DB_DATABASE', 'app_database');
    rs.stubEnv('BETTER_AUTH_SECRET', 'a-32-character-secret-for-tests!');
    rs.stubEnv('BETTER_AUTH_URL', 'http://localhost:3000');

    const database = new DatabaseService(new ConfigService());

    expect(database.dataSource.options).toMatchObject({
      type: 'mysql',
      host: 'database.internal',
      port: 3307,
      username: 'app_user',
      password: 'secret',
      database: 'app_database',
      synchronize: false,
    });
    expect(database.isConnected).toBe(false);
  });
});
