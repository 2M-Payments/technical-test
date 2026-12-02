import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import { HttpRequestError } from '~/handler/error.handler';
import { getValidatedRequestData } from '~/middlewares/validator.middleware';
import { ProductService } from '~/services/products/product.service';
import type {
  CreateProductDto,
  PaginateProductsQueryDto,
  ProductParamsDto,
  UpdateProductDto,
} from '~/types/product';

@injectable()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  /**
   * @openapi
   * /api/products:
   *   get:
   *     tags: [Products]
   *     summary: Paginate products
   *     parameters:
   *       - $ref: '#/components/parameters/ProductPage'
   *       - $ref: '#/components/parameters/ProductLimit'
   *       - $ref: '#/components/parameters/ProductSearch'
   *       - $ref: '#/components/parameters/ProductSortBy'
   *       - $ref: '#/components/parameters/ProductSortOrder'
   *     responses:
   *       200:
   *         description: Paginated product collection
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PaginatedProducts'
   */
  async paginate(request: Request, response: Response): Promise<Response> {
    const query = getValidatedRequestData<PaginateProductsQueryDto>(
      request,
      'query',
    );
    const data = await this.productService.paginate(query);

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
    const params = getValidatedRequestData<ProductParamsDto>(request, 'params');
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
    const body = getValidatedRequestData<CreateProductDto>(request, 'body');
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
    const body = getValidatedRequestData<UpdateProductDto>(request, 'body');
    const params = getValidatedRequestData<ProductParamsDto>(request, 'params');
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
    const params = getValidatedRequestData<ProductParamsDto>(request, 'params');
    const isRemoved = await this.productService.remove(params.id);

    if (isRemoved) {
      return response.status(204).send();
    }

    throw new HttpRequestError('Product not found.', 404);
  }
}
