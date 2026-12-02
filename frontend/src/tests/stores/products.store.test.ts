import { beforeEach, describe, expect, it, rs } from '@rstest/core';

const productService = rs.hoisted(() => ({
  paginate: rs.fn(),
  create: rs.fn(),
  update: rs.fn(),
  remove: rs.fn(),
  removeMany: rs.fn(),
}));

rs.mock('~/services/product.service', () => ({ productService }));

import { productsActions, productsStore } from '~/stores/products.store';
import type { Product } from '~/types/product';

const makeProduct = (id: number): Product => ({
  id,
  name: `Product ${id}`,
  description: null,
  price: id * 10,
  enabled: true,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
});

const pageOf = (products: Product[], page = 1, total = products.length) => ({
  data: products,
  meta: { page, limit: 10, total, totalPages: Math.ceil(total / 10) },
});

describe('products store', () => {
  beforeEach(() => {
    rs.resetAllMocks();
    productsActions.reset();
  });

  it('loads a page of products', async () => {
    productService.paginate.mockResolvedValue(pageOf([makeProduct(1)]));

    await productsActions.fetch();

    expect(productsStore.status).toBe('success');
    expect(productsStore.items).toEqual([makeProduct(1)]);
    expect(productsStore.meta.total).toBe(1);
  });

  it('stores the error message when loading fails', async () => {
    productService.paginate.mockRejectedValue(new Error('offline'));

    await productsActions.fetch();

    expect(productsStore.status).toBe('error');
    expect(productsStore.error).toBe('offline');
  });

  it('goes back to the first page and clears the selection on a new search', async () => {
    productService.paginate.mockResolvedValue(pageOf([]));
    productsStore.query.page = 3;
    productsActions.setSelectedIds([1, 2]);

    await productsActions.setSearch('mouse');

    expect(productsStore.query).toMatchObject({ page: 1, search: 'mouse' });
    expect(productsStore.selectedIds).toEqual([]);
    expect(productService.paginate).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, search: 'mouse' }),
    );
  });

  it('applies sorting and page size changes to the query', async () => {
    productService.paginate.mockResolvedValue(pageOf([]));

    await productsActions.setSort('price', 'ASC');
    await productsActions.setLimit(50);

    expect(productsStore.query).toMatchObject({
      sortBy: 'price',
      sortOrder: 'ASC',
      limit: 50,
      page: 1,
    });
  });

  it('ignores a response that arrives after a newer request', async () => {
    let resolveSlow: (value: unknown) => void = () => {};
    productService.paginate
      .mockReturnValueOnce(new Promise((resolve) => (resolveSlow = resolve)))
      .mockResolvedValueOnce(pageOf([makeProduct(2)]));

    const slow = productsActions.setPage(2);
    await productsActions.setPage(3);
    resolveSlow(pageOf([makeProduct(1)]));
    await slow;

    expect(productsStore.items).toEqual([makeProduct(2)]);
  });

  it('steps back a page when the current one becomes empty', async () => {
    productService.paginate
      .mockResolvedValueOnce(pageOf([], 3, 15))
      .mockResolvedValueOnce(pageOf([makeProduct(11)], 2, 15));
    productsStore.query.page = 3;

    await productsActions.fetch();

    expect(productsStore.query.page).toBe(2);
    expect(productsStore.items).toEqual([makeProduct(11)]);
  });

  it('updates a product in place', async () => {
    productService.paginate.mockResolvedValue(pageOf([makeProduct(1), makeProduct(2)]));
    await productsActions.fetch();
    productService.update.mockResolvedValue({ ...makeProduct(2), name: 'Renamed' });

    await productsActions.update(2, { name: 'Renamed' });

    expect(productsStore.items.map(({ name }) => name)).toEqual(['Product 1', 'Renamed']);
  });

  it('reloads the page after creating a product', async () => {
    productService.paginate.mockResolvedValue(pageOf([makeProduct(1)]));
    productService.create.mockResolvedValue(makeProduct(1));

    await productsActions.create({ name: 'Product 1', price: 10 });

    expect(productService.paginate).toHaveBeenCalledOnce();
  });

  it('deletes one product or the selected ones and reloads the page', async () => {
    productService.paginate.mockResolvedValue(pageOf([]));
    productService.removeMany.mockResolvedValue(2);
    productsActions.setSelectedIds([1, 2, 3]);

    await productsActions.remove(3);
    expect(productService.remove).toHaveBeenCalledWith(3);
    expect(productsStore.selectedIds).toEqual([1, 2]);

    await expect(productsActions.removeSelected()).resolves.toBe(2);
    expect(productService.removeMany).toHaveBeenCalledWith([1, 2]);
    expect(productsStore.selectedIds).toEqual([]);
    expect(productService.paginate).toHaveBeenCalledTimes(2);
  });
});
