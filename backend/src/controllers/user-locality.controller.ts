import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import { HttpRequestError } from '~/handler/error.handler';
import { UserLocalityService } from '~/services/users/user-locality.service';
import type { UpdateUserLocalitiesDto } from '~/types/user-locality';

@injectable()
export class UserLocalityController {
  constructor(private readonly userLocalityService: UserLocalityService) {}

  /**
   * @openapi
   * /api/users/me/localities:
   *   put:
   *     tags: [Users]
   *     summary: Replace the current user's localities
   *     security:
   *       - cookieAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UpdateUserLocalitiesInput'
   *     responses:
   *       200:
   *         description: User localities updated
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UpdateUserLocalitiesResponse'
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
   */
  async replace(request: Request, response: Response): Promise<Response> {
    const { localityIds } = request.body as UpdateUserLocalitiesDto;
    const userId = response.locals.userId as string;
    const updatedLocalityIds = await this.userLocalityService.replace(
      userId,
      localityIds,
    );

    if (updatedLocalityIds) {
      return response.json({ localityIds: updatedLocalityIds });
    }

    throw new HttpRequestError('One or more localities were not found.', 404);
  }
}
