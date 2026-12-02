import { describe, expect, it } from '@rstest/core';

import {
  createSeedLocalities,
  SEED_LOCALITY_COUNT,
} from '~/database/factories/locality.factory';

describe('locality seed', () => {
  it('creates deterministic, unique and non-empty locality names', () => {
    const localities = createSeedLocalities();
    const names = localities.map(({ name }) => name);

    expect(localities).toHaveLength(SEED_LOCALITY_COUNT);
    expect(names.every((name) => name.length > 0)).toBe(true);
    expect(new Set(names).size).toBe(names.length);
    expect(createSeedLocalities()).toEqual(localities);
  });
});
