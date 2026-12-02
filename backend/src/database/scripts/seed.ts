import 'reflect-metadata';
import { logger } from '@rsbuild/core';
import { container } from 'tsyringe';
import { In } from 'typeorm';

import { DatabaseService } from '~/database/database.service';
import { Locality } from '~/database/entities/locality.entity';
import { Product } from '~/database/entities/product.entity';
import { createSeedLocalities } from '~/database/factories/locality.factory';
import { createSeedProducts } from '~/database/factories/product.factory';

type Database = DatabaseService['dataSource'];

/** Inserts the localities that do not exist yet, matched by name. */
const seedLocalities = async (dataSource: Database): Promise<void> => {
  const repository = dataSource.getRepository(Locality);
  const localities = createSeedLocalities();
  const names = localities.map(({ name }) => name);
  const existing = await repository.findBy({ name: In(names) });
  const existingNames = new Set(existing.map(({ name }) => name));
  const missing = localities.filter(({ name }) => !existingNames.has(name));

  const created = missing.length > 0 ? await repository.save(missing) : [];
  logger.success(`${created.length} locality(ies) seeded.`);
};

/** Inserts the sample products only when the table is empty. */
const seedProducts = async (dataSource: Database): Promise<void> => {
  const repository = dataSource.getRepository(Product);

  if ((await repository.count()) > 0) {
    logger.info('Products already exist, skipping product seed.');
    return;
  }

  const products = createSeedProducts();
  await repository.save(products);
  logger.success(`${products.length} product(s) seeded.`);
};

const seed = async (): Promise<void> => {
  const database = container.resolve(DatabaseService);

  const isConnected = await database.connect();

  if (isConnected) {
    try {
      const { dataSource } = database;

      await dataSource.runMigrations();
      await seedLocalities(dataSource);
      await seedProducts(dataSource);
    } catch (e) {
      logger.error('Error seeding data', e);
      process.exitCode = 1;
    } finally {
      await database.disconnect();
    }
  }

  process.exit();
};

void seed();
