import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import type {
  CreateProductDto,
  ProductParamsDto,
  UpdateProductDto,
} from '~/dtos/product.dto';
import { HttpRequestError } from '~/handler/error.handler';
import { ProductService } from '~/services/products/product.service';

@injectable()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  /**
   * @openapi
   * /api/products:
   *   get:
   *     tags: [Products]
   *     summary: List products
   *     responses:
   *       200:
   *         description: Product collection
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductCollection'
   */
  async findAll(_request: Request, response: Response): Promise<Response> {
    const data = await this.productService.findAll();

    return response.json(data);
  }

  /**
   * @openapi
   * /api/products/{id}:
   *   get:
   *     tags: [Products]
   *     summary: Find a product by ID
   *     parameters:
   *       - $ref: '#/components/parameters/ProductId'
   *     responses:
   *       200:
   *         description: Product found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Product'
   *       400:
   *         description: Invalid product ID
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: Product not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async findById(request: Request, response: Response): Promise<Response> {
    const params = request.params as unknown as ProductParamsDto;
    const product = await this.productService.findById(params.id);

    if (product) {
      return response.status(200).json(product);
    }

    throw new HttpRequestError('Product not found.', 404);
  }

  /**
   * @openapi
   * /api/products:
   *   post:
   *     tags: [Products]
   *     summary: Create a product
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateProductInput'
   *     responses:
   *       201:
   *         description: Product created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Product'
   *       400:
   *         description: Invalid product data
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async create(request: Request, response: Response): Promise<Response> {
    const body = request.body as CreateProductDto;
    const product = await this.productService.create(body);

    if (product) {
      return response.status(201).json(product);
    }

    throw new HttpRequestError('Product could not be created.', 400);
  }

  /**
   * @openapi
   * /api/products/{id}:
   *   patch:
   *     tags: [Products]
   *     summary: Update a product
   *     parameters:
   *       - $ref: '#/components/parameters/ProductId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UpdateProductInput'
   *     responses:
   *       200:
   *         description: Product updated
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Product'
   *       400:
   *         description: Invalid product ID or data
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: Product not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async update(request: Request, response: Response): Promise<Response> {
    const body = request.body as UpdateProductDto;
    const params = request.params as unknown as ProductParamsDto;
    const product = await this.productService.update(params.id, body);

    if (product) {
      return response.status(200).json(product);
    }

    throw new HttpRequestError('Product not found.', 404);
  }

  /**
   * @openapi
   * /api/products/{id}:
   *   delete:
   *     tags: [Products]
   *     summary: Delete a product
   *     parameters:
   *       - $ref: '#/components/parameters/ProductId'
   *     responses:
   *       204:
   *         description: Product deleted
   *       400:
   *         description: Invalid product ID
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: Product not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async remove(request: Request, response: Response): Promise<Response> {
    const params = request.params as unknown as ProductParamsDto;
    const isRemoved = await this.productService.remove(params.id);

    if (isRemoved) {
      return response.status(204).send();
    }

    throw new HttpRequestError('Product not found.', 404);
  }
}
