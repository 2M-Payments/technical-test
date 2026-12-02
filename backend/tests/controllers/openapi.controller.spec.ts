import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { OpenApiController } from '~/controllers/openapi.controller';

const openApiDocument = rs.hoisted(() => ({ paths: {} }));

rs.mock('~/openapi', () => ({ openApiDocument }));

describe('OpenApiController', () => {
  it('returns the generated OpenAPI document', () => {
    const json = rs.fn();
    const controller = new OpenApiController();

    controller.get({} as Request, { json } as unknown as Response);

    expect(json).toHaveBeenCalledWith(openApiDocument);
  });
});
