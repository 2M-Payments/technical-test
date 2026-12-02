import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { z } from 'zod';

export type ValidationTarget = 'body' | 'params' | 'query';

/**
 * Creates a middleware that validates and normalizes one section of a request.
 *
 * @remarks
 * Validation failures are returned as `400` responses. Parsed values replace
 * the corresponding values on the request object before the next handler runs.
 *
 * @param schema - Zod schema used to parse and normalize the request data.
 * @param target - Request section to validate. Defaults to the request body.
 * @returns Express request handler that normalizes the request data.
 *
 * @public
 */
export const createValidator = <TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  target: ValidationTarget = 'body',
): RequestHandler => {
  return (request: Request, response: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse(request[target]);
      Object.assign(request[target], parsed);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        response.status(400).json({
          issues: error.issues,
          message: 'Validation failed',
        });
        return;
      }

      next(error);
    }
  };
};
