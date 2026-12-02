import { describe, expect, it, rs } from '@rstest/core';
import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

import { createValidator } from '~/middlewares/validator.middleware';

const createResponse = () => {
  const json = rs.fn();
  const status = rs.fn().mockReturnValue({ json });

  return { json, response: { status } as unknown as Response, status };
};

describe('createValidator', () => {
  it('normalizes the selected request section before continuing', () => {
    const next = rs.fn<NextFunction>();
    const request = {} as Request;
    // Like Express 5: every read parses the URL again into a new object.
    Object.defineProperty(request, 'query', {
      configurable: true,
      get: () => ({ page: '2' }),
    });
    const { response } = createResponse();
    const validate = createValidator(
      z.object({ page: z.coerce.number().int().positive() }),
      'query',
    );

    validate(request, response, next);

    expect(request.query).toEqual({ page: 2 });
    expect(next).toHaveBeenCalledOnce();
  });

  it('applies schema defaults to the request body', () => {
    const next = rs.fn<NextFunction>();
    const request = { body: { name: 'Mouse' } } as Request;
    const { response } = createResponse();
    const validate = createValidator(
      z.object({ name: z.string(), enabled: z.boolean().default(true) }),
    );

    validate(request, response, next);

    expect(request.body).toEqual({ name: 'Mouse', enabled: true });
    expect(next).toHaveBeenCalledOnce();
  });

  it('returns validation details without calling the next middleware', () => {
    const next = rs.fn<NextFunction>();
    const { json, response, status } = createResponse();
    const validate = createValidator(z.object({ name: z.string().min(1) }));

    validate({ body: { name: '' } } as Request, response, next);

    expect(status).toHaveBeenCalledWith(400);
    expect(json).toHaveBeenCalledWith({
      issues: expect.any(Array),
      message: 'Validation failed',
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards unexpected failures to Express', () => {
    const error = new Error('unexpected');
    const next = rs.fn<NextFunction>();
    const { response } = createResponse();
    const schema = {
      parse: () => {
        throw error;
      },
    } as z.ZodTypeAny;
    const validate = createValidator(schema);

    validate({ body: {} } as Request, response, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
