import type { Request, Response } from 'express';
import { injectable } from 'tsyringe';

import { HttpRequestError } from '~/handler/error.handler';
import { UserService } from '~/services/users/user.service';
import type { UpdateCurrentUserDto } from '~/types/user';

@injectable()
export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * @openapi
   * /api/users/me:
   *   patch:
   *     tags: [Users]
   *     summary: Update the authenticated user's profile
   *     description: >-
   *       Changes the name of the current user. Email and password are changed
   *       through the Better Auth endpoints, and localities through
   *       /api/users/me/localities.
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/UpdateCurrentUserInput'
   *     security:
   *       - cookieAuth: []
   *     responses:
   *       200:
   *         description: User updated
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/AuthUser'
   *       400:
   *         description: Invalid user data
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
   *         description: User not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  async updateMe(request: Request, response: Response): Promise<Response> {
    const input = request.body as UpdateCurrentUserDto;
    const userId = response.locals.userId as string;
    const user = await this.userService.update(userId, input);

    if (user) {
      return response.json(user);
    }

    throw new HttpRequestError('User not found.', 404);
  }
}
