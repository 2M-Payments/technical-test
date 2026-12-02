import type { userLocalityIdsDto } from '~/dtos/user-locality.dto';
import type { z } from 'zod';

export type UserLocalityIdsDto = z.infer<typeof userLocalityIdsDto>;
