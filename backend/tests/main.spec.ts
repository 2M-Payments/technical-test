import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => {
  const app = {
    get: rs.fn(),
    listen: rs.fn(),
    use: rs.fn(),
  };

  return {
    app,
    config: { get: rs.fn().mockReturnValue(4300) },
    connect: rs.fn().mockResolvedValue(true),
    info: rs.fn(),
    jsonMiddleware: {},
    json: rs.fn(),
    resolve: rs.fn(),
  };
});

rs.mock('@rsbuild/core', () => ({ logger: { info: mocks.info } }));
rs.mock('express', () => ({ default: () => mocks.app, json: mocks.json }));
rs.mock('~/config/config.service', () => ({
  ConfigService: class ConfigService {},
}));
rs.mock('~/container', () => ({
  container: { resolve: mocks.resolve },
}));
rs.mock('~/database/database.service', () => ({
  DatabaseService: class DatabaseService {},
}));

describe('API entry point', () => {
  it('configures JSON handling, serves the root endpoint, and starts after connecting', async () => {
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
    expect(mocks.connect).toHaveBeenCalledOnce();
    expect(mocks.app.listen).toHaveBeenCalledWith(4300, expect.any(Function));
    expect(mocks.info).toHaveBeenCalledWith('server is running on port 4300');

    const rootHandler = mocks.app.get.mock.calls.find(
      ([path]) => path === '/',
    )?.[1] as (
      request: { query: { id?: string } },
      response: { send: Function },
    ) => void;
    const send = rs.fn();

    rootHandler({ query: { id: 'request-123' } }, { send });

    expect(mocks.info).toHaveBeenCalledWith(
      'received request with id: request-123',
    );
    expect(send).toHaveBeenCalledWith(', World!');

    rootHandler({ query: {} }, { send });

    expect(mocks.info).toHaveBeenCalledWith(
      'received request with id: not-provided',
    );
  });
});
