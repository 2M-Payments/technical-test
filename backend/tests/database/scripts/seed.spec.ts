import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  connect: rs.fn(),
  createSeedUsers: rs.fn(),
  disconnect: rs.fn(),
  error: rs.fn(),
  exit: rs.fn(),
  getRepository: rs.fn(),
  resolve: rs.fn(),
  runMigrations: rs.fn(),
  success: rs.fn(),
  upsert: rs.fn(),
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
rs.mock('~/database/entities/user.entity', () => ({
  User: class User {},
}));
rs.mock('~/database/factories/user.factory', () => ({
  createSeedUsers: mocks.createSeedUsers,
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
    mocks.createSeedUsers.mockReset();
    mocks.disconnect.mockReset();
    mocks.error.mockReset();
    mocks.exit.mockReset();
    mocks.getRepository.mockReset();
    mocks.resolve.mockReset();
    mocks.runMigrations.mockReset();
    mocks.success.mockReset();
    mocks.upsert.mockReset();
    mocks.resolve.mockReturnValue({
      connect: mocks.connect,
      dataSource: {
        getRepository: mocks.getRepository,
        runMigrations: mocks.runMigrations,
      },
      disconnect: mocks.disconnect,
    });
    mocks.getRepository.mockReturnValue({ upsert: mocks.upsert });
  });

  afterEach(() => {
    rs.restoreAllMocks();
    rs.resetModules();
  });

  it('migrates, upserts users, and exits after a successful connection', async () => {
    const users = [{ name: 'Jane Doe', email: 'jane@example.com' }];
    mocks.connect.mockResolvedValue(true);
    mocks.createSeedUsers.mockReturnValue(users);
    mocks.runMigrations.mockResolvedValue(undefined);
    mocks.upsert.mockResolvedValue(undefined);

    await executeScript();

    expect(mocks.upsert).toHaveBeenCalledWith(users, ['email']);
    expect(mocks.success).toHaveBeenCalledWith('1 user(s) seeded.');
    expect(mocks.disconnect).toHaveBeenCalledOnce();
    expect(mocks.exit).toHaveBeenCalledWith(0);
  });

  it('logs seeding errors, disconnects, and exits', async () => {
    const error = new Error('write failed');
    mocks.connect.mockResolvedValue(true);
    mocks.createSeedUsers.mockReturnValue([]);
    mocks.runMigrations.mockRejectedValue(error);

    await executeScript();

    expect(mocks.error).toHaveBeenCalledWith('error seeding data', error);
    expect(mocks.disconnect).toHaveBeenCalledOnce();
    expect(mocks.exit).toHaveBeenCalledWith(0);
  });
});
