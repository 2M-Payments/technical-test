import type { environmentSchema } from '~/config';
import type { z } from 'zod';

/**
 * Environment configuration inferred from the Zod schema.
 *
 * @remarks
 * The schema applies defaults and coercions before values are exposed through
 * the configuration service.
 *
 * @public
 */
export type Environment = z.infer<typeof environmentSchema>;
