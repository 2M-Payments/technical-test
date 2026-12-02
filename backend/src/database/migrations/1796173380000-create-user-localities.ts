import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUserLocalities1796173380000 implements MigrationInterface {
  readonly name = 'CreateUserLocalities1796173380000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE user_localities (
        user_id VARCHAR(36) NOT NULL,
        locality_id INT NOT NULL,
        PRIMARY KEY (user_id, locality_id),
        CONSTRAINT fk_user_localities_user
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        CONSTRAINT fk_user_localities_locality
          FOREIGN KEY (locality_id) REFERENCES localities(id) ON DELETE CASCADE
      );
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE user_localities;
    `);
  }
}
