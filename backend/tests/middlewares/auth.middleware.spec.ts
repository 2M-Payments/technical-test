import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';
import type { NextFunction, Request, Response } from 'express';

import { HttpRequestError } from '~/handler/error.handler';

const mocks = rs.hoisted(() => ({
  fromNodeHeaders: rs.fn(),
  getSession: rs.fn(),
}));

rs.mock('better-auth/node', () => ({
  fromNodeHeaders: mocks.fromNodeHeaders,
}));
rs.mock('~/auth', () => ({
  auth: { api: { getSession: mocks.getSession } },
}));

import { requireAuthentication } from '~/middlewares/auth.middleware';

describe('requireAuthentication', () => {
  it('stores the authenticated user ID for subsequent handlers', async () => {
    const headers = {};
    const response = { locals: {} } as Response;
    const next = rs.fn<NextFunction>();
    mocks.fromNodeHeaders.mockReturnValue(headers);
    mocks.getSession.mockResolvedValue({ user: { id: 'user-1' } });

    await requireAuthentication({ headers } as Request, response, next);

    expect(mocks.getSession).toHaveBeenCalledWith({ headers });
    expect(response.locals.userId).toBe('user-1');
    expect(next).toHaveBeenCalledWith();
  });

  it('rejects requests without a valid session', async () => {
    const next = rs.fn<NextFunction>();
    mocks.getSession.mockResolvedValue(null);

    await requireAuthentication(
      { headers: {} } as Request,
      { locals: {} } as Response,
      next,
    );

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining<HttpRequestError>({
        message: 'Unauthorized.',
        status: 401,
      }),
    );
  });
});
