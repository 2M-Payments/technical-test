import { describe, expect, it } from '@rstest/core';

import { updateUserLocalitiesDto } from '~/dtos/user-locality.dto';

describe('updateUserLocalitiesDto', () => {
  it('coerces valid locality IDs', () => {
    expect(updateUserLocalitiesDto.parse({ localityIds: ['1', 2] })).toEqual({
      localityIds: [1, 2],
    });
  });

  it('allows clearing all localities and rejects duplicate IDs', () => {
    expect(updateUserLocalitiesDto.parse({ localityIds: [] })).toEqual({
      localityIds: [],
    });
    expect(
      updateUserLocalitiesDto.safeParse({ localityIds: [1, 1] }).success,
    ).toBe(false);
  });
});
