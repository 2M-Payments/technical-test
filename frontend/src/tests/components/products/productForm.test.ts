import { describe, expect, it } from '@rstest/core';

import { toProductFormValues, toProductInput } from '~/components/products/productForm';

describe('product form conversions', () => {
  it('trims values and drops an empty description from the payload', () => {
    expect(
      toProductInput({ name: '  Mouse ', description: '   ', price: 10, enabled: false }),
    ).toEqual({ name: 'Mouse', price: 10, enabled: false });
    expect(
      toProductInput({ name: 'Mouse', description: ' Sem fio ', price: 10, enabled: true }),
    ).toEqual({ name: 'Mouse', description: 'Sem fio', price: 10, enabled: true });
  });

  it('fills the form from an existing product', () => {
    expect(
      toProductFormValues({
        id: 1,
        name: 'Mouse',
        description: null,
        price: 10,
        enabled: true,
        createdAt: '',
        updatedAt: '',
      }),
    ).toEqual({ name: 'Mouse', description: '', price: 10, enabled: true });
  });
});
