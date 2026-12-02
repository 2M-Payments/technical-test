import { faker } from '@faker-js/faker';

import type { SeedProduct } from '~/types/product';

export type { SeedProduct } from '~/types/product';

export const SEED_PRODUCT_COUNT = 30;

export const createSeedProducts = (): SeedProduct[] => {
  faker.seed(20261201);

  return Array.from({ length: SEED_PRODUCT_COUNT }, (_, index) => ({
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: Number(faker.commerce.price({ min: 1, max: 1000, dec: 2 })),
    enabled: index % 2 === 0,
  }));
};
