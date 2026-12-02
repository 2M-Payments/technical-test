import { readFileSync } from 'node:fs';
import path from 'node:path';

export const openApiDocument = JSON.parse(
  readFileSync(
    path.resolve(process.cwd(), 'dist/swagger.json'),
    'utf-8',
  ),
);
