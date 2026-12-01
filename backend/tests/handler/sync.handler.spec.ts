import { describe, expect, it, rs } from '@rstest/core';
import type { NextFunction, Request, Response } from 'express';

import { syncHandler } from '~/handler/sync.handler';

describe('syncHandler', () => {
  it('forwards a rejected asynchronous handler error to next', async () => {
    const error = new Error('request failed');
    const next = rs.fn<NextFunction>();
    const handler = syncHandler(async () => {
      throw error;
    });

    /* @ts-ignore */
    handler({} as Request, {} as Response, next);

    await Promise.resolve();

    expect(next).toHaveBeenCalledWith(error);
  });

  it('passes the request, response, and next callback to the handler', async () => {
    const request = {} as Request;
    const response = {} as Response;
    const next = rs.fn<NextFunction>();
    const originalHandler = rs.fn();

    /* @ts-ignore */
    syncHandler(originalHandler)(request, response, next);

    await Promise.resolve();

    expect(originalHandler).toHaveBeenCalledWith(request, response, next);
    expect(next).not.toHaveBeenCalled();
  });
});
