import { describe, expect, it, rs } from '@rstest/core';
import type { NextFunction, Request, Response } from 'express';

import { HttpRequestError } from '~/handler/error.handler';
import { errorMiddleware } from '~/middlewares/error.middleware';

describe('errorMiddleware', () => {
  it('returns the status and message from an HTTP request error', () => {
    const json = rs.fn();
    const status = rs.fn().mockReturnValue({ json });
    const response = { status } as unknown as Response;

    errorMiddleware(
      new HttpRequestError('not found', 404),
      {} as Request,
      response,
      /* @ts-ignore */
      rs.fn<NextFunction>(),
    );

    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith({ status: 404, message: 'not found' });
  });

  it('hides unexpected error details behind an internal-server-error response', () => {
    const json = rs.fn();
    const status = rs.fn().mockReturnValue({ json });
    const response = { status } as unknown as Response;

    errorMiddleware(
      new Error('database password exposed') as HttpRequestError,
      {} as Request,
      response,
      /* @ts-ignore */
      rs.fn<NextFunction>(),
    );

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith({
      status: 500,
      message: 'internal server error',
    });
  });
});
