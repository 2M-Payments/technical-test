import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { LocalityController } from '~/controllers/locality.controller';

const locality = {
  createdAt: new Date(),
  id: 1,
  name: 'São Paulo',
  updatedAt: new Date(),
};

const createResponse = () => {
  const response = {
    json: rs.fn(),
    send: rs.fn(),
    status: rs.fn(),
  };
  response.status.mockReturnValue(response);

  return response as unknown as Response;
};

describe('LocalityController', () => {
  it('lists and creates localities', async () => {
    const findAll = rs.fn().mockResolvedValue([locality]);
    const create = rs.fn().mockResolvedValue(locality);
    const controller = new LocalityController({ create, findAll } as never);
    const response = createResponse();

    await controller.findAll({} as Request, response);
    expect(response.json).toHaveBeenCalledWith([locality]);

    await controller.create(
      { body: { name: 'São Paulo' } } as Request,
      response,
    );
    expect(create).toHaveBeenCalledWith({ name: 'São Paulo' });
    expect(response.status).toHaveBeenCalledWith(201);
  });

  it('returns a locality by ID and reports missing localities', async () => {
    const findById = rs
      .fn()
      .mockResolvedValueOnce(locality)
      .mockResolvedValue(null);
    const controller = new LocalityController({ findById } as never);
    const response = createResponse();
    const request = { params: { id: 1 } } as unknown as Request;

    await controller.findById(request, response);
    expect(response.json).toHaveBeenCalledWith(locality);
    await expect(controller.findById(request, response)).rejects.toMatchObject({
      message: 'Locality not found.',
      status: 404,
    });
  });

  it('updates and removes localities', async () => {
    const update = rs.fn().mockResolvedValue(locality);
    const remove = rs.fn().mockResolvedValue(true);
    const controller = new LocalityController({ remove, update } as never);
    const response = createResponse();

    await controller.update(
      { body: { name: 'Santos' }, params: { id: 1 } } as unknown as Request,
      response,
    );
    expect(update).toHaveBeenCalledWith(1, { name: 'Santos' });

    await controller.remove(
      { params: { id: 1 } } as unknown as Request,
      response,
    );
    expect(remove).toHaveBeenCalledWith(1);
    expect(response.status).toHaveBeenCalledWith(204);
  });
});
