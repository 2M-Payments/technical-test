import 'reflect-metadata';
import { beforeEach, describe, expect, it, rs } from '@rstest/core';

rs.mock('@rsbuild/core', () => ({
  logger: { error: rs.fn(), info: rs.fn() },
}));

rs.mock('typeorm', () => {
  const decorator = (): (() => undefined) => () => undefined;

  return {
    Column: decorator,
    CreateDateColumn: decorator,
    Entity: decorator,
    Like: rs.fn((value: string) => ({ value })),
    PrimaryGeneratedColumn: decorator,
    UpdateDateColumn: decorator,
  };
});

import { ProductService } from '~/services/products/product.service';

const product = {
  createdAt: new Date(),
  description: null,
  id: 1,
  name: 'Product',
  price: 10,
  enabled: true,
  updatedAt: new Date(),
};

const createService = () => {
  const repository = {
    create: rs.fn().mockReturnValue(product),
    delete: rs.fn(),
    findAndCount: rs.fn(),
    findOneBy: rs.fn(),
    remove: rs.fn(),
    save: rs.fn(),
  };
  const getRepository = rs.fn().mockReturnValue(repository);
  const service = new ProductService({
    dataSource: { getRepository },
  } as never);

  return { getRepository, repository, service };
};

describe('ProductService', () => {
  beforeEach(() => {
    rs.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  it('paginates products from the repository in descending creation order', async () => {
    const { repository, service } = createService();
    repository.findAndCount.mockResolvedValue([[product], 1]);
    const query = {
      limit: 20,
      page: 1,
      sortBy: 'createdAt' as const,
      sortOrder: 'DESC' as const,
    };

    await expect(service.paginate(query)).resolves.toEqual({
      data: [product],
      meta: { limit: 20, page: 1, total: 1, totalPages: 1 },
    });
    expect(repository.findAndCount).toHaveBeenCalledWith({
      order: { createdAt: 'DESC', id: 'DESC' },
      skip: 0,
      take: 20,
    });
  });

  it('searches by product name or description and applies the requested sort', async () => {
    const { repository, service } = createService();
    repository.findAndCount.mockResolvedValue([[product], 11]);

    await expect(
      service.paginate({
        limit: 5,
        page: 2,
        search: 'headphones',
        sortBy: 'price',
        sortOrder: 'ASC',
      }),
    ).resolves.toMatchObject({
      meta: { limit: 5, page: 2, total: 11, totalPages: 3 },
    });
    expect(repository.findAndCount).toHaveBeenCalledWith({
      order: { price: 'ASC', id: 'ASC' },
      skip: 5,
      take: 5,
      where: [
        { name: { value: '%headphones%' } },
        { description: { value: '%headphones%' } },
      ],
    });
  });

  it('returns an empty page when pagination fails', async () => {
    const { repository, service } = createService();
    repository.findAndCount.mockRejectedValue(new Error('connection lost'));

    await expect(
      service.paginate({
        limit: 20,
        page: 1,
        sortBy: 'createdAt',
        sortOrder: 'DESC',
      }),
    ).resolves.toEqual({
      data: [],
      meta: { limit: 20, page: 1, total: 0, totalPages: 0 },
    });
  });

  it('creates a product through the repository', async () => {
    const { repository, service } = createService();
    repository.save.mockResolvedValue(product);
    const input = { name: 'Product', price: 10 };

    await expect(service.create(input)).resolves.toEqual(product);
    expect(repository.create).toHaveBeenCalledWith(input);
    expect(repository.save).toHaveBeenCalledWith(product);
  });

  it('creates multiple products through the repository', async () => {
    const { repository, service } = createService();
    const products = [product, { ...product, id: 2 }];
    repository.create.mockReturnValue(products);
    repository.save.mockResolvedValue(products);
    const input = {
      products: [
        { name: 'Product', price: 10 },
        { name: 'Another product', price: 20 },
      ],
    };

    await expect(service.createMany(input)).resolves.toEqual(products);
    expect(repository.create).toHaveBeenCalledWith(input.products);
    expect(repository.save).toHaveBeenCalledWith(products);
  });

  it('returns null without saving when the product does not exist', async () => {
    const { repository, service } = createService();
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.update(1, { enabled: false })).resolves.toBeNull();
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('returns null when updating a product fails', async () => {
    const { repository, service } = createService();
    repository.findOneBy.mockResolvedValue(product);
    repository.save.mockRejectedValue(new Error('connection lost'));

    await expect(service.update(1, { enabled: false })).resolves.toBeNull();
  });

  it('finds a product by id', async () => {
    const { repository, service } = createService();
    repository.findOneBy.mockResolvedValue(product);

    await expect(service.findById(1)).resolves.toEqual(product);
    expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });

  it('returns null when finding a product by id fails', async () => {
    const { repository, service } = createService();
    repository.findOneBy.mockRejectedValue(new Error('connection lost'));

    await expect(service.findById(1)).resolves.toBeNull();
  });

  it('returns null when the product cannot be prepared for saving', async () => {
    const { repository, service } = createService();
    repository.create.mockImplementation(() => {
      throw new Error('invalid entity');
    });

    await expect(
      service.create({ name: 'Product', price: 10 }),
    ).resolves.toBeNull();
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('returns false when removing a product fails', async () => {
    const { repository, service } = createService();
    repository.findOneBy.mockResolvedValue(product);
    repository.remove.mockRejectedValue(new Error('connection lost'));

    await expect(service.remove(1)).resolves.toBe(false);
  });

  it('deletes multiple products and returns the affected count', async () => {
    const { repository, service } = createService();
    repository.delete.mockResolvedValue({ affected: 2 });

    await expect(service.removeMany({ ids: [1, 2] })).resolves.toBe(2);
    expect(repository.delete).toHaveBeenCalledWith([1, 2]);
  });
});
