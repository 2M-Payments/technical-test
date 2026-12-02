import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import 'reflect-metadata';

import { auth } from '~/auth';
import type { AuthUserDto } from '~/types/auth';
import type { UpdateCurrentUserDto } from '~/types/user';

@injectable()
export class UserService {
  /**
   * Updates the user's profile through Better Auth, so its `users` table
   * stays the single source of truth.
   *
   * @returns The updated user, or `null` when the user does not exist or the
   * operation fails.
   */
  async update(
    userId: string,
    input: UpdateCurrentUserDto,
  ): Promise<AuthUserDto | null> {
    try {
      const context = await auth.$context;
      const user = await context.internalAdapter.updateUser(userId, input);

      if (!user) {
        return null;
      }

      logger.info('Updated user profile', { userId });

      return user as unknown as AuthUserDto;
    } catch (error) {
      logger.error('Failed to update user profile', error);
      return null;
    }
  }
}
