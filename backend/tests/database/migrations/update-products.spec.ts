import { describe, expect, it, rs } from '@rstest/core';
import type { QueryRunner } from 'typeorm';

import { CreateProducts1735689600000 } from '~/database/migrations/1735689600000-create-products';
import { UpdateProducts1796173369828 } from '~/database/migrations/1796173369828-update-products';
import { CreateLocalities1796173370000 } from '~/database/migrations/1796173370000-create-localities';
import { CreateUserLocalities1796173380000 } from '~/database/migrations/1796173380000-create-user-localities';
import { migrations } from '~/database/migrations';

const normalize = (sql: string): string => sql.replace(/\s+/g, ' ').trim();

const createQueryRunner = () => {
  const query = rs.fn().mockResolvedValue(undefined);

  return { query, queryRunner: { query } as unknown as QueryRunner };
};

describe('UpdateProducts1796173369828', () => {
  it('replaces the status column with an enabled flag', async () => {
    const { query, queryRunner } = createQueryRunner();

    await new UpdateProducts1796173369828().up(queryRunner);

    expect(query).toHaveBeenCalledOnce();
    expect(normalize(query.mock.calls[0][0] as string)).toBe(
      'ALTER TABLE products DROP COLUMN status, ADD COLUMN enabled BOOLEAN NOT NULL DEFAULT TRUE;',
    );
  });

  it('restores the status column during rollback', async () => {
    const { query, queryRunner } = createQueryRunner();

    await new UpdateProducts1796173369828().down(queryRunner);

    expect(query).toHaveBeenCalledOnce();
    expect(normalize(query.mock.calls[0][0] as string)).toBe(
      "ALTER TABLE products DROP COLUMN enabled, ADD COLUMN status VARCHAR(50) NOT NULL DEFAULT 'active';",
    );
  });

  it('runs after the create migration', () => {
    expect(migrations).toEqual([
      CreateProducts1735689600000,
      UpdateProducts1796173369828,
      CreateLocalities1796173370000,
      CreateUserLocalities1796173380000,
    ]);
  });
});
