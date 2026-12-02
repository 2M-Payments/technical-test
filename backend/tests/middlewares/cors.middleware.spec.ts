import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({ cors: rs.fn(), handler: {} }));

rs.mock('cors', () => ({ default: mocks.cors }));

import { createCorsMiddleware } from '~/middlewares/cors.middleware';

describe('createCorsMiddleware', () => {
  it('allows credentialed requests from the trusted origins only', () => {
    mocks.cors.mockReturnValue(mocks.handler);

    expect(createCorsMiddleware(['http://localhost:5173'])).toBe(mocks.handler);
    expect(mocks.cors).toHaveBeenCalledWith({
      origin: ['http://localhost:5173'],
      credentials: true,
    });
  });
});
