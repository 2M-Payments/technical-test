import { describe, expect, it } from '@rstest/core';

import { userLocalityIdsDto } from '~/dtos/user-locality.dto';

describe('userLocalityIdsDto', () => {
  it('coerces valid locality IDs', () => {
    expect(userLocalityIdsDto.parse({ localityIds: ['1', 2] })).toEqual({
      localityIds: [1, 2],
    });
  });

  it('rejects empty or duplicated IDs', () => {
    expect(userLocalityIdsDto.safeParse({}).success).toBe(false);
    expect(userLocalityIdsDto.safeParse({ localityIds: [] }).success).toBe(
      false,
    );
    expect(userLocalityIdsDto.safeParse({ localityIds: [1, 1] }).success).toBe(
      false,
    );
  });
});
