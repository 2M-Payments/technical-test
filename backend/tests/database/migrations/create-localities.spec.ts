import { describe, expect, it, rs } from '@rstest/core';
import type { QueryRunner } from 'typeorm';

import { CreateLocalities1796173370000 } from '~/database/migrations/1796173370000-create-localities';
import { migrations } from '~/database/migrations';

const normalize = (sql: string): string => sql.replace(/\s+/g, ' ').trim();

describe('CreateLocalities1796173370000', () => {
  it('creates the localities table', async () => {
    const query = rs.fn().mockResolvedValue(undefined);
    const queryRunner = { query } as unknown as QueryRunner;

    await new CreateLocalities1796173370000().up(queryRunner);

    expect(normalize(query.mock.calls[0][0] as string)).toContain(
      'CREATE TABLE localities',
    );
    expect(normalize(query.mock.calls[0][0] as string)).toContain(
      'name VARCHAR(150) NOT NULL',
    );
  });

  it('removes the localities table during rollback', async () => {
    const query = rs.fn().mockResolvedValue(undefined);
    const queryRunner = { query } as unknown as QueryRunner;

    await new CreateLocalities1796173370000().down(queryRunner);

    expect(normalize(query.mock.calls[0][0] as string)).toBe(
      'DROP TABLE localities;',
    );
  });

  it('is exposed by the migrations index', () => {
    expect(migrations).toContain(CreateLocalities1796173370000);
  });
});
