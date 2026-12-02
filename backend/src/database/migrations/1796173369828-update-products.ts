import type { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateProducts1796173369828 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE products
        DROP COLUMN status,
        ADD COLUMN enabled BOOLEAN NOT NULL DEFAULT TRUE;
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE products
        DROP COLUMN enabled,
        ADD COLUMN status VARCHAR(50) NOT NULL DEFAULT 'active';
    `);
  }
}
