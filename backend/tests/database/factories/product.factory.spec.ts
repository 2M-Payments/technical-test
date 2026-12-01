import { describe, expect, it } from '@rstest/core';

import { createSeedProducts } from '~/database/factories/product.factory';

describe('product seed', () => {
  it('creates deterministic products with valid prices and statuses', () => {
    const products = createSeedProducts();

    expect(products).toHaveLength(10);
    expect(products.every((product) => product.price > 0)).toBe(true);
    expect(products.map((product) => product.status)).toContain('active');
    expect(products.map((product) => product.status)).toContain('inactive');
    expect(createSeedProducts()).toEqual(products);
  });
});
