import { faker } from '@faker-js/faker';

export type SeedUser = {
  name: string;
  email: string;
};

export const createSeedUsers = (): SeedUser[] => {
  faker.seed(20261201);

  return Array.from({ length: 10 }, (_, index) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      name: `${firstName} ${lastName}`,
      email: `seed-${index}-${faker.internet
        .email({ firstName, lastName })
        .toLowerCase()}`,
    };
  });
};
