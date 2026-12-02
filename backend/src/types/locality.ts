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

/**
 * Locality data used by the database seed.
 *
 * @internal
 */
export type SeedLocality = {
  /** Locality name, used as the seed's natural key. */
  name: string;
};
