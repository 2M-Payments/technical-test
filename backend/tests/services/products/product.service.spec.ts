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
  beforeEach(() => {
    rs.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  it('lists products from the repository in descending creation order', async () => {
    const { repository, service } = createService();
    repository.find.mockResolvedValue([product]);

    await expect(service.findAll()).resolves.toEqual([product]);
    expect(repository.find).toHaveBeenCalledWith({
      order: { createdAt: 'DESC' },
    });
  });

  it('returns an empty collection when listing products fails', async () => {
    const { repository, service } = createService();
    repository.find.mockRejectedValue(new Error('connection lost'));

    await expect(service.findAll()).resolves.toEqual([]);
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
});
