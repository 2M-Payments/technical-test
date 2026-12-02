import type { Request, Response } from 'express';

import { openApiDocument } from '~/openapi';

export class OpenApiController {
  /**
   * @openapi
   * /api/openapi.json:
   *   get:
   *     tags: [Docs]
   *     summary: Get the OpenAPI document
   *     responses:
   *       200:
   *         description: OpenAPI document
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OpenApiDocument'
   */
  get(_request: Request, response: Response): Response {
    return response.json(openApiDocument);
  }
}
