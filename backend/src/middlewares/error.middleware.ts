import { logger } from '@rsbuild/core';
import type { NextFunction, Request, Response } from 'express';

import type { HttpRequestError } from '~/handler/error.handler';

export const errorMiddleware = (
  error: HttpRequestError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const status = error.status || 500;

  logger.error(error.message, { status, stack: error.stack });

  res
    .status(status)
    .json({
      status,
      message: error.status ? error.message : 'internal server error',
    });
};
