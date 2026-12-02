import type { Locality } from '~/database/entities/locality.entity';
import type {
  createLocalityDto,
  localityParamsDto,
  updateLocalityDto,
} from '~/dtos/locality.dto';
import type { z } from 'zod';

export type CreateLocalityDto = z.infer<typeof createLocalityDto>;
export type UpdateLocalityDto = z.infer<typeof updateLocalityDto>;
export type LocalityParamsDto = z.infer<typeof localityParamsDto>;
export type Localities = Locality[];
