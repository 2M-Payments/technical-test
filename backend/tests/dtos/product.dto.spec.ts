import { describe, expect, it } from '@rstest/core';

import { paginateProductsQueryDto } from '~/dtos/product.dto';

describe('paginateProductsQueryDto', () => {
  it('applies pagination and sorting defaults', () => {
    expect(paginateProductsQueryDto.parse({})).toEqual({
      limit: 20,
      page: 1,
      sortBy: 'createdAt',
      sortOrder: 'DESC',
    });
  });

  it('rejects invalid pagination and sorting values', () => {
    expect(
      paginateProductsQueryDto.safeParse({
        limit: 101,
        page: 0,
        sortBy: 'id',
        sortOrder: 'UP',
      }).success,
    ).toBe(false);
  });
});
