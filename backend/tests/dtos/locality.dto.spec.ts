import { describe, expect, it } from '@rstest/core';

import {
  createLocalityDto,
  localityParamsDto,
  updateLocalityDto,
} from '~/dtos/locality.dto';

describe('locality DTOs', () => {
  it('validates creation, updates, and IDs', () => {
    expect(createLocalityDto.parse({ name: ' São Paulo ' })).toEqual({
      name: 'São Paulo',
    });
    expect(updateLocalityDto.parse({ name: 'London' })).toEqual({
      name: 'London',
    });
    expect(localityParamsDto.parse({ id: '1' })).toEqual({ id: 1 });
  });

  it('rejects empty locality data', () => {
    expect(createLocalityDto.safeParse({ name: ' ' }).success).toBe(false);
    expect(updateLocalityDto.safeParse({}).success).toBe(false);
    expect(localityParamsDto.safeParse({ id: 0 }).success).toBe(false);
  });
});
