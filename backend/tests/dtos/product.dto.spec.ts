import { describe, expect, it } from '@rstest/core';

import {
  createManyProductsDto,
  deleteManyProductsDto,
  paginateProductsQueryDto,
} from '~/dtos/product.dto';

describe('paginateProductsQueryDto', () => {
  it('applies pagination and sorting defaults', () => {
    expect(paginateProductsQueryDto.parse({})).toEqual({
      limit: 20,
      page: 1,
      sortBy: 'createdAt',
      sortOrder: 'DESC',
    });
  });

  it('accepts every sortable field', () => {
    for (const sortBy of [
      'createdAt',
      'updatedAt',
      'name',
      'price',
      'enabled',
    ]) {
      expect(
        paginateProductsQueryDto.parse({ sortBy, sortOrder: 'ASC' }),
      ).toMatchObject({ sortBy, sortOrder: 'ASC' });
    }
  });

  it('validates bulk product creation and deletion input', () => {
    expect(
      createManyProductsDto.parse({
        products: [{ name: 'Product', price: 10 }],
      }),
    ).toEqual({
      products: [{ enabled: true, name: 'Product', price: 10 }],
    });
    expect(deleteManyProductsDto.parse({ ids: ['1', 2] })).toEqual({
      ids: [1, 2],
    });
    expect(createManyProductsDto.safeParse({ products: [] }).success).toBe(
      false,
    );
    expect(deleteManyProductsDto.safeParse({ ids: [] }).success).toBe(false);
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
