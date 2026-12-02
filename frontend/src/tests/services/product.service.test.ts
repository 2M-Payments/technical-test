import { beforeEach, describe, expect, it, rs } from '@rstest/core';

const api = rs.hoisted(() => ({
  get: rs.fn(),
  post: rs.fn(),
  patch: rs.fn(),
  delete: rs.fn(),
}));

rs.mock('~/services/api', () => ({ api }));

import { productService } from '~/services/product.service';

const product = {
  id: 1,
  name: 'Mouse',
  description: null,
  price: 10,
  enabled: true,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

describe('productService', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  it('paginates and omits an empty search', async () => {
    const page = { data: [product], meta: { page: 1, limit: 10, total: 1, totalPages: 1 } };
    api.get.mockResolvedValue({ data: page });

    await expect(
      productService.paginate({
        page: 1,
        limit: 10,
        search: '',
        sortBy: 'createdAt',
        sortOrder: 'DESC',
      }),
    ).resolves.toEqual(page);
    expect(api.get).toHaveBeenCalledWith('/products', {
      params: { page: 1, limit: 10, search: undefined, sortBy: 'createdAt', sortOrder: 'DESC' },
    });
  });

  it('creates, updates and deletes one product', async () => {
    api.post.mockResolvedValue({ data: product });
    api.patch.mockResolvedValue({ data: { ...product, price: 20 } });
    api.delete.mockResolvedValue({ data: undefined });

    await expect(productService.create({ name: 'Mouse', price: 10 })).resolves.toEqual(product);
    await expect(productService.update(1, { price: 20 })).resolves.toMatchObject({ price: 20 });
    await productService.remove(1);

    expect(api.post).toHaveBeenCalledWith('/products', { name: 'Mouse', price: 10 });
    expect(api.patch).toHaveBeenCalledWith('/products/1', { price: 20 });
    expect(api.delete).toHaveBeenCalledWith('/products/1');
  });

  it('deletes products in bulk', async () => {
    api.delete.mockResolvedValue({ data: { deleted: 2 } });

    await expect(productService.removeMany([1, 2])).resolves.toBe(2);

    expect(api.delete).toHaveBeenCalledWith('/products/bulk', { data: { ids: [1, 2] } });
  });
});
