import 'reflect-metadata';
import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  query: rs.fn(),
  statfs: rs.fn(),
}));

rs.mock('node:fs/promises', () => ({ statfs: mocks.statfs }));

import { HealthService } from '~/services/health.service';

const createDatabase = (isConnected: boolean) =>
  ({
    dataSource: { query: mocks.query },
    isConnected,
  }) as never;

describe('HealthService', () => {
  beforeEach(() => {
    mocks.query.mockReset();
    mocks.statfs.mockReset();
    rs.spyOn(process, 'memoryUsage').mockReturnValue({
      arrayBuffers: 0,
      external: 0,
      heapTotal: 1,
      heapUsed: 128 * 1024 * 1024,
      rss: 1,
    });
  });

  afterEach(() => {
    rs.restoreAllMocks();
  });

  it('reports healthy database, disk, and heap indicators', async () => {
    mocks.query.mockResolvedValue([]);
    mocks.statfs.mockResolvedValue({ bsize: 1_024, blocks: 100, bavail: 20 });

    const health = await new HealthService(createDatabase(true)).check();

    expect(health.status).toBe('ok');
    expect(health.info).toEqual(
      expect.objectContaining({
        database: expect.objectContaining({ status: 'up' }),
        disk: expect.objectContaining({ status: 'up' }),
        memory_heap: expect.objectContaining({ status: 'up' }),
      }),
    );
    expect(health.error).toEqual({});
  });

  it('reports unavailable indicators without throwing', async () => {
    mocks.statfs.mockResolvedValue({ bsize: 1_024, blocks: 100, bavail: 1 });
    rs.spyOn(process, 'memoryUsage').mockReturnValue({
      arrayBuffers: 0,
      external: 0,
      heapTotal: 1,
      heapUsed: 768 * 1024 * 1024,
      rss: 1,
    });

    const health = await new HealthService(createDatabase(false)).check();

    expect(health.status).toBe('error');
    expect(health.info).toEqual({});
    expect(health.error).toEqual(
      expect.objectContaining({
        database: expect.objectContaining({ status: 'down' }),
        disk: expect.objectContaining({ status: 'down' }),
        memory_heap: expect.objectContaining({ status: 'down' }),
      }),
    );
  });
});
