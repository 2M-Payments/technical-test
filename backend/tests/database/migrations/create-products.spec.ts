import { describe, expect, it, rs } from '@rstest/core';
import type { QueryRunner } from 'typeorm';

import { CreateProducts1735689600000 } from '~/database/migrations/1735689600000-create-products';
import { migrations } from '~/database/migrations';

const normalize = (sql: string): string => sql.replace(/\s+/g, ' ').trim();

const createQueryRunner = () => {
  const query = rs.fn().mockResolvedValue(undefined);

  return { query, queryRunner: { query } as unknown as QueryRunner };
};

describe('CreateProducts1735689600000', () => {
  it('creates the products table with price and status columns', async () => {
    const { query, queryRunner } = createQueryRunner();

    await new CreateProducts1735689600000().up(queryRunner);

    expect(query).toHaveBeenCalledOnce();
    const sql = normalize(query.mock.calls[0][0] as string);

    expect(sql).toContain('CREATE TABLE products');
    expect(sql).toContain('id INT AUTO_INCREMENT PRIMARY KEY');
    expect(sql).toContain('price DECIMAL(10, 2) UNSIGNED NOT NULL');
    expect(sql).toContain("status VARCHAR(50) NOT NULL DEFAULT 'active'");
  });

  it('removes the products table during rollback', async () => {
    const { query, queryRunner } = createQueryRunner();

    await new CreateProducts1735689600000().down(queryRunner);

    expect(query).toHaveBeenCalledOnce();
    expect(normalize(query.mock.calls[0][0] as string)).toBe(
      'DROP TABLE products;',
    );
  });

  it('is exposed by the migrations index', () => {
    expect(migrations).toContain(CreateProducts1735689600000);
  });
});
