import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  class Locality {}
  class Product {}

  return {
    Locality,
    Product,
    connect: rs.fn(),
    createSeedLocalities: rs.fn(),
    createSeedProducts: rs.fn(),
    disconnect: rs.fn(),
    error: rs.fn(),
    exit: rs.fn(),
    info: rs.fn(),
    localityRepository: { findBy: rs.fn(), save: rs.fn() },
    productRepository: { count: rs.fn(), save: rs.fn() },
    resolve: rs.fn(),
    runMigrations: rs.fn(),
    success: rs.fn(),
  };
});

rs.mock('@rsbuild/core', () => ({
  logger: { error: mocks.error, info: mocks.info, success: mocks.success },
}));
rs.mock('tsyringe', () => ({
  container: { resolve: mocks.resolve },
}));
rs.mock('typeorm', () => ({ In: (ids: unknown[]) => ({ in: ids }) }));
rs.mock('~/database/database.service', () => ({
  DatabaseService: class DatabaseService {},
}));
rs.mock('~/database/entities/locality.entity', () => ({
  Locality: mocks.Locality,
}));
rs.mock('~/database/entities/product.entity', () => ({
  Product: mocks.Product,
}));
rs.mock('~/database/factories/locality.factory', () => ({
  createSeedLocalities: mocks.createSeedLocalities,
}));
rs.mock('~/database/factories/product.factory', () => ({
  createSeedProducts: mocks.createSeedProducts,
}));

const executeScript = async (): Promise<void> => {
  await import('~/database/scripts/seed');
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
};

const getRepository = (entity: unknown) =>
  entity === mocks.Locality ? mocks.localityRepository : mocks.productRepository;

describe('seed script', () => {
  beforeEach(() => {
    rs.resetModules();
    rs.clearAllMocks();
    rs.spyOn(process, 'exit').mockImplementation(mocks.exit as never);
    process.exitCode = undefined;

    mocks.resolve.mockReturnValue({
      connect: mocks.connect,
      dataSource: { getRepository, runMigrations: mocks.runMigrations },
      disconnect: mocks.disconnect,
    });
    mocks.connect.mockResolvedValue(true);
    mocks.createSeedLocalities.mockReturnValue([
      { name: 'Curitiba' },
      { name: 'São Paulo' },
    ]);
    mocks.createSeedProducts.mockReturnValue([
      { name: 'Product', price: 10, enabled: true },
    ]);
    mocks.localityRepository.findBy.mockResolvedValue([
      { id: 1, name: 'Curitiba' },
    ]);
    mocks.localityRepository.save.mockResolvedValue([
      { id: 2, name: 'São Paulo' },
    ]);
    mocks.productRepository.count.mockResolvedValue(0);
  });

  afterEach(() => {
    rs.restoreAllMocks();
    rs.resetModules();
    process.exitCode = undefined;
  });

  it('seeds missing localities and products', async () => {
    await executeScript();

    expect(mocks.runMigrations).toHaveBeenCalledOnce();
    expect(mocks.localityRepository.findBy).toHaveBeenCalledWith({
      name: { in: ['Curitiba', 'São Paulo'] },
    });
    expect(mocks.localityRepository.save).toHaveBeenCalledWith([
      { name: 'São Paulo' },
    ]);
    expect(mocks.productRepository.save).toHaveBeenCalledWith([
      { name: 'Product', price: 10, enabled: true },
    ]);
    expect(mocks.success).toHaveBeenCalledWith('1 locality(ies) seeded.');
    expect(mocks.success).toHaveBeenCalledWith('1 product(s) seeded.');
    expect(mocks.disconnect).toHaveBeenCalledOnce();
    expect(process.exitCode).toBeUndefined();
    expect(mocks.exit).toHaveBeenCalledOnce();
  });

  it('skips data that already exists', async () => {
    mocks.localityRepository.findBy.mockResolvedValue([
      { id: 1, name: 'Curitiba' },
      { id: 2, name: 'São Paulo' },
    ]);
    mocks.productRepository.count.mockResolvedValue(5);

    await executeScript();

    expect(mocks.localityRepository.save).not.toHaveBeenCalled();
    expect(mocks.productRepository.save).not.toHaveBeenCalled();
  });

  it('logs seeding errors, disconnects, and exits with failure', async () => {
    const error = new Error('write failed');
    mocks.runMigrations.mockRejectedValue(error);

    await executeScript();

    expect(mocks.error).toHaveBeenCalledWith('Error seeding data', error);
    expect(mocks.disconnect).toHaveBeenCalledOnce();
    expect(process.exitCode).toBe(1);
    expect(mocks.exit).toHaveBeenCalledOnce();
  });
});
