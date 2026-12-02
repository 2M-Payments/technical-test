import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { z } from 'zod';

export type ValidationTarget = 'body' | 'params' | 'query';

type ValidatedRequestData = Partial<Record<ValidationTarget, unknown>>;
type RequestWithValidatedData = Request & {
  validatedData: ValidatedRequestData;
};

/**
 * Creates a middleware that validates and normalizes one section of a request.
 *
 * @remarks
 * Validation failures are returned as `400` responses. Parsed values are kept
 * separately because Express 5 exposes `query` as a read-only getter.
 *
 * @param schema - Zod schema used to parse and normalize the request data.
 * @param target - Request section to validate. Defaults to the request body.
 * @returns Express request handler that stores the normalized request data.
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
      const validatedRequest = request as RequestWithValidatedData;

      validatedRequest.validatedData = {
        ...validatedRequest.validatedData,
        [target]: parsed,
      };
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

/**
 * Gets normalized data produced by {@link createValidator}.
 *
 * @remarks
 * The original request value is returned when the middleware did not run. This
 * supports direct controller calls while production routes always use the
 * normalized value.
 *
 * @param request - Express request that may contain validated data.
 * @param target - Request section to retrieve.
 * @returns Normalized value for the requested section.
 *
 * @public
 */
export const getValidatedRequestData = <T>(
  request: Request,
  target: ValidationTarget,
): T => {
  const validatedRequest = request as Partial<RequestWithValidatedData>;

  return (validatedRequest.validatedData?.[target] ?? request[target]) as T;
};
