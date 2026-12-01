import { z } from 'zod';

export const environmentSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3000),
  DB_HOST: z.string().trim().min(1).default('localhost'),
  DB_PORT: z.coerce.number().int().min(1).max(65_535).default(3306),
  DB_USERNAME: z.string().trim().min(1).default('root'),
  DB_PASSWORD: z.string().default(''),
  DB_DATABASE: z.string().trim().min(1).default('technical_test'),
});

export type Environment = z.infer<typeof environmentSchema>;
