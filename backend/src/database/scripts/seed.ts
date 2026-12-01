import 'reflect-metadata';
import { logger } from '@rsbuild/core';

import { container } from '~/container';
import { DatabaseService } from '~/database/database.service';
import { Product } from '~/database/entities/product.entity';
import { createSeedProducts } from '~/database/factories/product.factory';

const seed = async (): Promise<void> => {
  const products = createSeedProducts();
  const database = container.resolve(DatabaseService);

  const isConnected = await database.connect();

  if (isConnected) {
    try {
      await database.dataSource.runMigrations();
      await database.dataSource.getRepository(Product).save(products);
      logger.success(`${products.length} product(s) seeded.`);
    } catch (e) {
      logger.error('error seeding data', e);
    } finally {
      await database.disconnect();
    }
  }

  process.exit(0);
};

seed();
