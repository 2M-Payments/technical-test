import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { UserController } from '~/controllers/user.controller';

const createResponse = () =>
  ({ json: rs.fn(), locals: { userId: 'user-1' } }) as unknown as Response;

const request = { body: { name: 'Ada' } } as Request;

describe('UserController', () => {
  it('updates the current user', async () => {
    const user = { id: 'user-1', name: 'Ada' };
    const update = rs.fn().mockResolvedValue(user);
    const controller = new UserController({ update } as never);
    const response = createResponse();

    await controller.updateMe(request, response);

    expect(update).toHaveBeenCalledWith('user-1', { name: 'Ada' });
    expect(response.json).toHaveBeenCalledWith(user);
  });

  it('reports a missing user', async () => {
    const update = rs.fn().mockResolvedValue(null);
    const controller = new UserController({ update } as never);

    await expect(
      controller.updateMe(request, createResponse()),
    ).rejects.toMatchObject({ message: 'User not found.', status: 404 });
  });
});
