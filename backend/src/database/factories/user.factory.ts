import { faker } from '@faker-js/faker';

export type SeedUser = {
  name: string;
  email: string;
};

export const createSeedUsers = (): SeedUser[] => {
  faker.seed(20261201);

  return Array.from({ length: 10 }, (_) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      name: `${firstName} ${lastName}`,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    };
  });
};
