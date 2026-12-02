import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import { HttpRequestError } from '~/handler/error.handler';
import { UserLocalityService } from '~/services/users/user-locality.service';
import type { UserLocalityIdsDto } from '~/types/user-locality';

@injectable()
export class UserLocalityController {
  constructor(private readonly userLocalityService: UserLocalityService) {}

  /**
   * @openapi
   * /api/users/me/localities:
   *   get:
   *     tags: [Users]
   *     summary: List the current user's localities
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: User localities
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
   *   post:
   *     tags: [Users]
   *     summary: Add localities to the current user
   *     security:
   *       - cookieAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UserLocalityIdsInput'
   *     responses:
   *       200:
   *         description: Localities added; returns all user locality IDs
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UserLocalityIdsResponse'
   *       400:
   *         description: Invalid request body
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
   *         description: One or more localities do not exist
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *   delete:
   *     tags: [Users]
   *     summary: Remove localities from the current user
   *     security:
   *       - cookieAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UserLocalityIdsInput'
   *     responses:
   *       200:
   *         description: Localities removed; returns all user locality IDs
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UserLocalityIdsResponse'
   *       400:
   *         description: Invalid request body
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
  async findAll(_request: Request, response: Response): Promise<Response> {
    const userId = response.locals.userId as string;

    return response.json(await this.userLocalityService.findByUser(userId));
  }

  async add(request: Request, response: Response): Promise<Response> {
    const { localityIds } = request.body as UserLocalityIdsDto;
    const userId = response.locals.userId as string;
    const result = await this.userLocalityService.add(userId, localityIds);

    if (result) {
      return response.json({ localityIds: result });
    }

    throw new HttpRequestError('One or more localities were not found.', 404);
  }

  async remove(request: Request, response: Response): Promise<Response> {
    const { localityIds } = request.body as UserLocalityIdsDto;
    const userId = response.locals.userId as string;
    const result = await this.userLocalityService.remove(userId, localityIds);

    if (result) {
      return response.json({ localityIds: result });
    }

    throw new HttpRequestError('Failed to remove user localities.', 500);
  }
}
