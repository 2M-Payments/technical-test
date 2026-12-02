import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { UserLocalityController } from '~/controllers/user-locality.controller';

const createResponse = () => {
  const response = { json: rs.fn(), locals: { userId: 'user-1' } };

  return response as unknown as Response;
};

describe('UserLocalityController', () => {
  it('lists the current user localities', async () => {
    const localities = [{ id: 1, name: 'São Paulo' }];
    const findByUser = rs.fn().mockResolvedValue(localities);
    const controller = new UserLocalityController({ findByUser } as never);
    const response = createResponse();

    await controller.findAll({} as Request, response);

    expect(findByUser).toHaveBeenCalledWith('user-1');
    expect(response.json).toHaveBeenCalledWith(localities);
  });

  it('adds localities to the current user', async () => {
    const add = rs.fn().mockResolvedValue([1, 2]);
    const controller = new UserLocalityController({ add } as never);
    const response = createResponse();

    await controller.add({ body: { localityIds: [2] } } as Request, response);

    expect(add).toHaveBeenCalledWith('user-1', [2]);
    expect(response.json).toHaveBeenCalledWith({ localityIds: [1, 2] });
  });

  it('reports nonexistent localities when adding', async () => {
    const add = rs.fn().mockResolvedValue(null);
    const controller = new UserLocalityController({ add } as never);

    await expect(
      controller.add(
        { body: { localityIds: [99] } } as Request,
        createResponse(),
      ),
    ).rejects.toMatchObject({
      message: 'One or more localities were not found.',
      status: 404,
    });
  });

  it('removes localities from the current user', async () => {
    const remove = rs.fn().mockResolvedValue([1]);
    const controller = new UserLocalityController({ remove } as never);
    const response = createResponse();

    await controller.remove(
      { body: { localityIds: [2] } } as Request,
      response,
    );

    expect(remove).toHaveBeenCalledWith('user-1', [2]);
    expect(response.json).toHaveBeenCalledWith({ localityIds: [1] });
  });

  it('reports failures when removing', async () => {
    const remove = rs.fn().mockResolvedValue(null);
    const controller = new UserLocalityController({ remove } as never);

    await expect(
      controller.remove(
        { body: { localityIds: [2] } } as Request,
        createResponse(),
      ),
    ).rejects.toMatchObject({ status: 500 });
  });
});
