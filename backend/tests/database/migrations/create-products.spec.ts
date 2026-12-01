import { describe, expect, it } from '@rstest/core';
import type { QueryRunner } from 'typeorm';

import { CreateProducts1735689600000 } from '~/database/migrations/1735689600000-create-products';
import { migrations } from '~/database/migrations';

describe('CreateProducts1735689600000', () => {
  it('creates the products table with price and status columns', async () => {
    const migration = new CreateProducts1735689600000();
    let createdTable: Parameters<QueryRunner['createTable']>[0] | undefined;

    const queryRunner = {
      createTable: async (
        table: Parameters<QueryRunner['createTable']>[0],
      ): Promise<void> => {
        createdTable = table;
      },
    } as unknown as QueryRunner;

    await migration.up(queryRunner);

    expect(createdTable?.name).toBe('products');
    expect(createdTable?.columns).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: 'id',
          isPrimary: true,
          isGenerated: true,
        }),
        expect.objectContaining({
          name: 'price',
          type: 'decimal',
          unsigned: true,
        }),
        expect.objectContaining({
          name: 'status',
          default: "'active'",
        }),
      ]),
    );
  });

  it('removes the products table during rollback', async () => {
    const migration = new CreateProducts1735689600000();
    let droppedTable: Parameters<QueryRunner['dropTable']>[0] | undefined;

    const queryRunner = {
      dropTable: async (
        table: Parameters<QueryRunner['dropTable']>[0],
      ): Promise<void> => {
        droppedTable = table;
      },
    } as unknown as QueryRunner;

    await migration.down(queryRunner);

    expect(droppedTable).toBe('products');
  });

  it('is exposed by the migrations index', () => {
    expect(migrations).toContain(CreateProducts1735689600000);
  });
});
