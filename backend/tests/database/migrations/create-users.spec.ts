import { describe, expect, it } from '@rstest/core';
import type { QueryRunner } from 'typeorm';

import { CreateUsers1735689600000 } from '~/database/migrations/1735689600000-create-users';
import { migrations } from '~/database/migrations';

describe('CreateUsers1735689600000', () => {
  it('creates the users table with a unique e-mail column', async () => {
    const migration = new CreateUsers1735689600000();
    let createdTable: Parameters<QueryRunner['createTable']>[0] | undefined;

    const queryRunner = {
      createTable: async (
        table: Parameters<QueryRunner['createTable']>[0],
      ): Promise<void> => {
        createdTable = table;
      },
    } as unknown as QueryRunner;

    await migration.up(queryRunner);

    expect(createdTable?.name).toBe('users');
    expect(createdTable?.columns).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: 'id',
          isPrimary: true,
          isGenerated: true,
        }),
        expect.objectContaining({
          name: 'email',
          isUnique: true,
        }),
      ]),
    );
  });

  it('removes the users table during rollback', async () => {
    const migration = new CreateUsers1735689600000();
    let droppedTable: Parameters<QueryRunner['dropTable']>[0] | undefined;

    const queryRunner = {
      dropTable: async (
        table: Parameters<QueryRunner['dropTable']>[0],
      ): Promise<void> => {
        droppedTable = table;
      },
    } as unknown as QueryRunner;

    await migration.down(queryRunner);

    expect(droppedTable).toBe('users');
  });

  it('is exposed by the migrations index', () => {
    expect(migrations).toContain(CreateUsers1735689600000);
  });
});
