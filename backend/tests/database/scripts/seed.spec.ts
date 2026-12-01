import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  connect: rs.fn(),
  createSeedProducts: rs.fn(),
  disconnect: rs.fn(),
  error: rs.fn(),
  exit: rs.fn(),
  getRepository: rs.fn(),
  resolve: rs.fn(),
  runMigrations: rs.fn(),
  success: rs.fn(),
  save: rs.fn(),
}));

rs.mock('@rsbuild/core', () => ({
  logger: { error: mocks.error, success: mocks.success },
}));
rs.mock('~/container', () => ({
  container: { resolve: mocks.resolve },
}));
rs.mock('~/database/database.service', () => ({
  DatabaseService: class DatabaseService {},
}));
rs.mock('~/database/entities/product.entity', () => ({
  Product: class Product {},
}));
rs.mock('~/database/factories/product.factory', () => ({
  createSeedProducts: mocks.createSeedProducts,
}));

const executeScript = async (): Promise<void> => {
  await import('~/database/scripts/seed');
  await new Promise<void>((resolve) => setImmediate(resolve));
};

describe('seed script', () => {
  beforeEach(() => {
    rs.resetModules();
    rs.spyOn(process, 'exit').mockImplementation(mocks.exit as never);
    mocks.connect.mockReset();
    mocks.createSeedProducts.mockReset();
    mocks.disconnect.mockReset();
    mocks.error.mockReset();
    mocks.exit.mockReset();
    mocks.getRepository.mockReset();
    mocks.resolve.mockReset();
    mocks.runMigrations.mockReset();
    mocks.success.mockReset();
    mocks.save.mockReset();
    mocks.resolve.mockReturnValue({
      connect: mocks.connect,
      dataSource: {
        getRepository: mocks.getRepository,
        runMigrations: mocks.runMigrations,
      },
      disconnect: mocks.disconnect,
    });
    mocks.getRepository.mockReturnValue({ save: mocks.save });
  });

  afterEach(() => {
    rs.restoreAllMocks();
    rs.resetModules();
  });

  it('migrates, saves products, and exits after a successful connection', async () => {
    const products = [{ name: 'Product', price: 10, status: 'active' }];
    mocks.connect.mockResolvedValue(true);
    mocks.createSeedProducts.mockReturnValue(products);
    mocks.runMigrations.mockResolvedValue(undefined);
    mocks.save.mockResolvedValue(undefined);

    await executeScript();

    expect(mocks.save).toHaveBeenCalledWith(products);
    expect(mocks.success).toHaveBeenCalledWith('1 product(s) seeded.');
    expect(mocks.disconnect).toHaveBeenCalledOnce();
    expect(mocks.exit).toHaveBeenCalledWith(0);
  });

  it('logs seeding errors, disconnects, and exits', async () => {
    const error = new Error('write failed');
    mocks.connect.mockResolvedValue(true);
    mocks.createSeedProducts.mockReturnValue([]);
    mocks.runMigrations.mockRejectedValue(error);

    await executeScript();

    expect(mocks.error).toHaveBeenCalledWith('error seeding data', error);
    expect(mocks.disconnect).toHaveBeenCalledOnce();
    expect(mocks.exit).toHaveBeenCalledWith(0);
  });
});
