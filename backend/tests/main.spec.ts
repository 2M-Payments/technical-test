import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const app = {
    listen: rs.fn(),
    use: rs.fn(),
  };

  return {
    app,
    authRouter: {},
    config: { get: rs.fn().mockReturnValue(4300) },
    connect: rs.fn().mockResolvedValue(true),
    configure: rs.fn(),
    info: rs.fn(),
    jsonMiddleware: {},
    json: rs.fn(),
    resolve: rs.fn(),
    routes: {},
  };
});

rs.mock('@rsbuild/core', () => ({ logger: { info: mocks.info } }));
rs.mock('@nathan3boss/exval', () => ({ configure: mocks.configure }));
rs.mock('express', () => ({ default: () => mocks.app, json: mocks.json }));
rs.mock('~/config/config.service', () => ({
  ConfigService: class ConfigService {},
}));
rs.mock('tsyringe', () => ({
  container: { resolve: mocks.resolve },
}));
rs.mock('~/database/database.service', () => ({
  DatabaseService: class DatabaseService {},
}));
rs.mock('~/routes', () => ({
  authRouter: mocks.authRouter,
  routes: mocks.routes,
}));

describe('API entry point', () => {
  it('mounts routers and starts after connecting to the database', async () => {
    mocks.json.mockReturnValue(mocks.jsonMiddleware);
    mocks.app.listen.mockImplementation((_port, onListening: () => void) => {
      onListening();
    });
    mocks.resolve.mockReturnValueOnce(mocks.config).mockReturnValueOnce({
      connect: mocks.connect,
    });

    await import('~/main');
    await Promise.resolve();

    expect(mocks.app.use).toHaveBeenCalledWith(mocks.jsonMiddleware);
    expect(mocks.app.use).toHaveBeenCalledWith('/api/auth', mocks.authRouter);
    expect(mocks.app.use).toHaveBeenCalledWith(mocks.routes);
    expect(mocks.configure).toHaveBeenCalledWith({
      validationMessage: 'Fields are required.',
    });
    expect(mocks.connect).toHaveBeenCalledOnce();
    expect(mocks.app.listen).toHaveBeenCalledWith(4300, expect.any(Function));
    expect(mocks.info).toHaveBeenCalledWith('server is running on port 4300');
  });
});
