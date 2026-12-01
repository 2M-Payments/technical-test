import { faker } from '@faker-js/faker';

export type SeedProduct = {
  name: string;
  description: string;
  price: number;
  status: 'active' | 'inactive';
};

export const createSeedProducts = (): SeedProduct[] => {
  faker.seed(20261201);

  return Array.from({ length: 10 }, (_, index) => ({
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: Number(faker.commerce.price({ min: 1, max: 1000, dec: 2 })),
    status: index % 2 === 0 ? 'active' : 'inactive',
  }));
};
