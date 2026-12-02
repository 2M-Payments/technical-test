import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import { HttpRequestError } from '~/handler/error.handler';
import { ProductService } from '~/services/products/product.service';
import type {
  CreateManyProductsDto,
  CreateProductDto,
  DeleteManyProductsDto,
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
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: Paginated product collection
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PaginatedProducts'
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async paginate(request: Request, response: Response): Promise<Response> {
    const query = request.query as unknown as PaginateProductsQueryDto;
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
   *     security:
   *       - cookieAuth: []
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
   *       401:
   *         description: Authentication required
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
   *     security:
   *       - cookieAuth: []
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
   *       401:
   *         description: Authentication required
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
   * /api/products/bulk:
   *   post:
   *     tags: [Products]
   *     summary: Create products in bulk
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/CreateManyProductsInput'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       201:
   *         description: Products created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/CreateManyProductsResponse'
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async createMany(request: Request, response: Response): Promise<Response> {
    const input = request.body as CreateManyProductsDto;
    const products = await this.productService.createMany(input);

    if (products) {
      return response.status(201).json(products);
    }

    throw new HttpRequestError('Products could not be created.', 400);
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
   *     security:
   *       - cookieAuth: []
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
   *       401:
   *         description: Authentication required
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
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       204:
   *         description: Product deleted
   *       400:
   *         description: Invalid product ID
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       401:
   *         description: Authentication required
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

  /**
   * @openapi
   * /api/products/bulk:
   *   delete:
   *     tags: [Products]
   *     summary: Delete products in bulk
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/DeleteManyProductsInput'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: Number of products deleted
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/DeleteManyProductsResponse'
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async removeMany(request: Request, response: Response): Promise<Response> {
    const input = request.body as DeleteManyProductsDto;
    const deleted = await this.productService.removeMany(input);

    if (!!deleted) {
      return response.json({ deleted });
    }

    throw new HttpRequestError('Products could not be deleted.', 400);
  }
}
