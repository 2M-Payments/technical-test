import type { Request, Response } from 'express';

import { openApiDocument } from '~/openapi';

export class OpenApiController {
  get(_request: Request, response: Response): Response {
    return response.json(openApiDocument);
  }
}
