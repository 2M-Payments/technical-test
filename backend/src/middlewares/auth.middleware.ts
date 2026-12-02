import { fromNodeHeaders } from 'better-auth/node';
import type { NextFunction, Request, RequestHandler, Response } from 'express';

import { auth } from '~/auth';
import { HttpRequestError } from '~/handler/error.handler';

export const requireAuthentication: RequestHandler = async (
  request: Request,
  response: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(request.headers),
    });

    if (session) {
      response.locals.userId = session.user.id;
      next();
      return;
    }
  } catch {

  }

  next(new HttpRequestError('Unauthorized.', 401));
};
