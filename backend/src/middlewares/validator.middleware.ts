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

      // Express 5 exposes `query` through a getter that re-parses the URL on
      // every read, so the parsed value must replace the property itself.
      Object.defineProperty(request, target, {
        configurable: true,
        enumerable: true,
        value: parsed,
        writable: true,
      });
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
