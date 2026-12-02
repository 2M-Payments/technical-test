import { fakerPT_BR as faker } from '@faker-js/faker';

import type { SeedLocality } from '~/types/locality';

export type { SeedLocality } from '~/types/locality';

export const SEED_LOCALITY_COUNT = 15;

/**
 * Generates deterministic, uniquely named Brazilian localities.
 */
export const createSeedLocalities = (): SeedLocality[] => {
  faker.seed(20261202);

  const names = new Set<string>();

  while (names.size < SEED_LOCALITY_COUNT) {
    names.add(faker.location.city());
  }

  return [...names].map((name) => ({ name }));
};
