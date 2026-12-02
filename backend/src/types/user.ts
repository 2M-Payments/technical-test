import type { updateCurrentUserDto } from '~/dtos/user.dto';
import type { z } from 'zod';

/**
 * Personal data the authenticated user may change. Email and password have
 * dedicated Better Auth endpoints; localities have `/users/me/localities`.
 *
 * @public
 */
export type UpdateCurrentUserDto = z.infer<typeof updateCurrentUserDto>;
