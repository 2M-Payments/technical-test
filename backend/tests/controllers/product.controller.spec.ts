import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';
import type { Request, Response } from 'express';

import { ProductController } from '~/controllers/product.controller';

const product = {
  createdAt: new Date(),
  description: null,
  id: 1,
  name: 'Product',
  price: 10,
  status: 'active',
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

describe('ProductController', () => {
  it('returns paginated products', async () => {
    const result = {
      data: [product],
      meta: { limit: 20, page: 1, total: 1, totalPages: 1 },
    };
    const paginate = rs.fn().mockResolvedValue(result);
    const controller = new ProductController({ paginate } as never);
    const response = createResponse();
    const request = { query: { page: 1, limit: 20 } } as Request;

    await controller.paginate(request, response);

    expect(paginate).toHaveBeenCalledWith({ page: 1, limit: 20 });
    expect(response.json).toHaveBeenCalledWith(result);
  });

  it('creates a validated product', async () => {
    const create = rs.fn().mockResolvedValue(product);
    const controller = new ProductController({ create } as never);
    const response = createResponse();
    const request = {
      body: { name: 'Product', price: 10 },
    } as Request;

    await controller.create(request, response);

    expect(create).toHaveBeenCalledWith({ name: 'Product', price: 10 });
    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.json).toHaveBeenCalledWith(product);
  });

  it('throws a request error when the product could not be created', async () => {
    const create = rs.fn().mockResolvedValue(null);
    const controller = new ProductController({ create } as never);
    const response = createResponse();
    const request = {
      body: { name: 'Product', price: 10 },
    } as Request;

    await expect(controller.create(request, response)).rejects.toMatchObject({
      message: 'Product could not be created.',
      status: 400,
    });
    expect(response.status).not.toHaveBeenCalled();
  });

  it('throws a request error when the product does not exist', async () => {
    const findById = rs.fn().mockResolvedValue(null);
    const controller = new ProductController({ findById } as never);
    const response = createResponse();
    const request = { params: { id: 1 } } as unknown as Request;

    await expect(controller.findById(request, response)).rejects.toMatchObject({
      message: 'Product not found.',
      status: 404,
    });

    expect(findById).toHaveBeenCalledWith(1);
  });
});
