import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import { HttpRequestError } from '~/handler/error.handler';
import { LocalityService } from '~/services/localities/locality.service';
import type {
  CreateLocalityDto,
  LocalityParamsDto,
  UpdateLocalityDto,
} from '~/types/locality';

@injectable()
export class LocalityController {
  constructor(private readonly localityService: LocalityService) {}

  /**
   * @openapi
   * /api/localities:
   *   get:
   *     tags: [Localities]
   *     summary: List all localities
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: Locality collection
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/LocalityCollection'
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async findAll(_request: Request, response: Response): Promise<Response> {
    return response.json(await this.localityService.findAll());
  }

  /**
   * @openapi
   * /api/localities/{id}:
   *   get:
   *     tags: [Localities]
   *     summary: Find a locality by ID
   *     parameters:
   *       - $ref: '#/components/parameters/LocalityId'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: Locality found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Locality'
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: Locality not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async findById(request: Request, response: Response): Promise<Response> {
    const { id } = request.params as unknown as LocalityParamsDto;
    const locality = await this.localityService.findById(id);

    if (locality) {
      return response.json(locality);
    }

    throw new HttpRequestError('Locality not found.', 404);
  }

  /**
   * @openapi
   * /api/localities:
   *   post:
   *     tags: [Localities]
   *     summary: Create a locality
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/LocalityInput'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       201:
   *         description: Locality created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Locality'
   *       400:
   *         description: Invalid locality data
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
    const input = request.body as CreateLocalityDto;
    const locality = await this.localityService.create(input);

    if (locality) {
      return response.status(201).json(locality);
    }

    throw new HttpRequestError('Locality could not be created.', 400);
  }

  /**
   * @openapi
   * /api/localities/{id}:
   *   patch:
   *     tags: [Localities]
   *     summary: Update a locality
   *     parameters:
   *       - $ref: '#/components/parameters/LocalityId'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UpdateLocalityInput'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: Locality updated
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Locality'
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: Locality not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async update(request: Request, response: Response): Promise<Response> {
    const { id } = request.params as unknown as LocalityParamsDto;
    const input = request.body as UpdateLocalityDto;
    const locality = await this.localityService.update(id, input);

    if (locality) {
      return response.json(locality);
    }

    throw new HttpRequestError('Locality not found.', 404);
  }

  /**
   * @openapi
   * /api/localities/{id}:
   *   delete:
   *     tags: [Localities]
   *     summary: Delete a locality
   *     parameters:
   *       - $ref: '#/components/parameters/LocalityId'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       204:
   *         description: Locality deleted
   *       401:
   *         description: Authentication required
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: Locality not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async remove(request: Request, response: Response): Promise<Response> {
    const { id } = request.params as unknown as LocalityParamsDto;
    const removed = await this.localityService.remove(id);

    if (removed) {
      return response.status(204).send();
    }

    throw new HttpRequestError('Locality not found.', 404);
  }
}
