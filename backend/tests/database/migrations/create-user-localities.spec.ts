import { describe, expect, it, rs } from '@rstest/core';
import type { QueryRunner } from 'typeorm';

import { CreateUserLocalities1796173380000 } from '~/database/migrations/1796173380000-create-user-localities';
import { migrations } from '~/database/migrations';

const normalize = (sql: string): string => sql.replace(/\s+/g, ' ').trim();

describe('CreateUserLocalities1796173380000', () => {
  it('creates the user-localities relationship table', async () => {
    const query = rs.fn().mockResolvedValue(undefined);
    const queryRunner = { query } as unknown as QueryRunner;

    await new CreateUserLocalities1796173380000().up(queryRunner);

    const sql = normalize(query.mock.calls[0][0] as string);
    expect(sql).toContain('CREATE TABLE user_localities');
    expect(sql).toContain('PRIMARY KEY (user_id, locality_id)');
    expect(sql).toContain('REFERENCES users(id)');
    expect(sql).toContain('REFERENCES localities(id)');
  });

  it('removes the relationship table during rollback', async () => {
    const query = rs.fn().mockResolvedValue(undefined);
    const queryRunner = { query } as unknown as QueryRunner;

    await new CreateUserLocalities1796173380000().down(queryRunner);

    expect(normalize(query.mock.calls[0][0] as string)).toBe(
      'DROP TABLE user_localities;',
    );
  });

  it('is exposed by the migrations index', () => {
    expect(migrations).toContain(CreateUserLocalities1796173380000);
  });
});
