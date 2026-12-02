import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { UserLocalityController } from '~/controllers/user-locality.controller';

const createResponse = () => {
  const response = { json: rs.fn(), locals: { userId: 'user-1' } };

  return response as unknown as Response;
};

describe('UserLocalityController', () => {
  it('updates the current user localities', async () => {
    const replace = rs.fn().mockResolvedValue([1, 2]);
    const controller = new UserLocalityController({ replace } as never);
    const response = createResponse();

    await controller.replace(
      { body: { localityIds: [1, 2] } } as Request,
      response,
    );

    expect(replace).toHaveBeenCalledWith('user-1', [1, 2]);
    expect(response.json).toHaveBeenCalledWith({ localityIds: [1, 2] });
  });

  it('reports nonexistent localities', async () => {
    const replace = rs.fn().mockResolvedValue(null);
    const controller = new UserLocalityController({ replace } as never);

    await expect(
      controller.replace(
        { body: { localityIds: [99] } } as Request,
        createResponse(),
      ),
    ).rejects.toMatchObject({
      message: 'One or more localities were not found.',
      status: 404,
    });
  });
});
