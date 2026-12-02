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
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Product found
   *       400:
   *         description: Invalid product ID
   *       404:
   *         description: Product not found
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
   *             type: object
   *             required: [name, price]
   *             properties:
   *               name:
   *                 type: string
   *               description:
   *                 type: string
   *                 nullable: true
   *               price:
   *                 type: number
   *                 format: double
   *               status:
   *                 type: string
   *     responses:
   *       201:
   *         description: Product created
   *       400:
   *         description: Invalid product data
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
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *     responses:
   *       200:
   *         description: Product updated
   *       400:
   *         description: Invalid product ID or data
   *       404:
   *         description: Product not found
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
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       204:
   *         description: Product deleted
   *       400:
   *         description: Invalid product ID
   *       404:
   *         description: Product not found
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
