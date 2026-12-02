import { describe, expect, it } from '@rstest/core';

import { createSeedProducts } from '~/database/factories/product.factory';

describe('product seed', () => {
  it('creates deterministic products with valid prices and enabled flags', () => {
    const products = createSeedProducts();

    expect(products).toHaveLength(30);
    expect(products.every((product) => product.price > 0)).toBe(true);
    expect(products.map((product) => product.enabled)).toContain(true);
    expect(products.map((product) => product.enabled)).toContain(false);
    expect(createSeedProducts()).toEqual(products);
  });
});
