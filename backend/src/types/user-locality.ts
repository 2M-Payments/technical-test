import type { updateUserLocalitiesDto } from '~/dtos/user-locality.dto';
import type { z } from 'zod';

export type UpdateUserLocalitiesDto = z.infer<typeof updateUserLocalitiesDto>;
