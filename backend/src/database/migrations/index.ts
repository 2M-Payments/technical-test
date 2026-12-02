import { CreateProducts1735689600000 } from '~/database/migrations/1735689600000-create-products';
import { UpdateProducts1796173369828 } from '~/database/migrations/1796173369828-update-products';
import { CreateLocalities1796173370000 } from '~/database/migrations/1796173370000-create-localities';
import { CreateUserLocalities1796173380000 } from '~/database/migrations/1796173380000-create-user-localities';

export const migrations = [
  CreateProducts1735689600000,
  UpdateProducts1796173369828,
  CreateLocalities1796173370000,
  CreateUserLocalities1796173380000,
];
