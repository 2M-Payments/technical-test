import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

rs.mock('typeorm', () => {
  const decorator = (): (() => undefined) => () => undefined;

  return {
    Column: decorator,
    CreateDateColumn: decorator,
    Entity: decorator,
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
  status: 'active',
  updatedAt: new Date(),
};

const createService = () => {
  const repository = {
    create: rs.fn().mockReturnValue(product),
    find: rs.fn(),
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
  it('lists products from the repository in descending creation order', async () => {
    const { repository, service } = createService();
    repository.find.mockResolvedValue([product]);

    await expect(service.findAll()).resolves.toEqual([product]);
    expect(repository.find).toHaveBeenCalledWith({
      order: { createdAt: 'DESC' },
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

  it('returns null without saving when the product does not exist', async () => {
    const { repository, service } = createService();
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.update(1, { status: 'inactive' })).resolves.toBeNull();
    expect(repository.save).not.toHaveBeenCalled();
  });
});
