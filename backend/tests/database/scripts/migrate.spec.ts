import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  connect: rs.fn(),
  disconnect: rs.fn(),
  error: rs.fn(),
  resolve: rs.fn(),
  runMigrations: rs.fn(),
  success: rs.fn(),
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

const executeScript = async (): Promise<void> => {
  await import('~/database/scripts/migrate');
  await new Promise<void>((resolve) => setImmediate(resolve));
};

describe('migrate script', () => {
  beforeEach(() => {
    rs.resetModules();
    mocks.connect.mockReset();
    mocks.disconnect.mockReset();
    mocks.error.mockReset();
    mocks.resolve.mockReset();
    mocks.runMigrations.mockReset();
    mocks.success.mockReset();
    mocks.resolve.mockReturnValue({
      connect: mocks.connect,
      dataSource: { runMigrations: mocks.runMigrations },
      disconnect: mocks.disconnect,
    });
  });

  afterEach(() => {
    rs.resetModules();
  });

  it('runs migrations and disconnects after a successful connection', async () => {
    mocks.connect.mockResolvedValue(true);
    mocks.runMigrations.mockResolvedValue([{}, {}]);

    await executeScript();

    expect(mocks.runMigrations).toHaveBeenCalledOnce();
    expect(mocks.success).toHaveBeenCalledWith('2 migration(s) applied.');
    expect(mocks.disconnect).toHaveBeenCalledOnce();
  });

  it('logs migration errors and always disconnects once connected', async () => {
    const error = new Error('migration failed');
    mocks.connect.mockResolvedValue(true);
    mocks.runMigrations.mockRejectedValue(error);

    await executeScript();

    expect(mocks.error).toHaveBeenCalledWith('migration failed', error);
    expect(mocks.disconnect).toHaveBeenCalledOnce();
  });
});
