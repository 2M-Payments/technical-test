import type { Product } from '~/database/entities/product.entity';
import type {
  createManyProductsDto,
  createProductDto,
  deleteManyProductsDto,
  paginateProductsQueryDto,
  productParamsDto,
} from '~/dtos/product.dto';
import type { z } from 'zod';

/**
 * Input accepted when creating a product.
 *
 * @remarks
 * Inferred from {@link createProductDto}, so its TypeScript contract always
 * matches the request validator.
 *
 * @public
 */
export type CreateProductDto = z.infer<typeof createProductDto>;
export type CreateManyProductsDto = z.infer<typeof createManyProductsDto>;
export type DeleteManyProductsDto = z.infer<typeof deleteManyProductsDto>;

/**
 * Partial input accepted when updating a product.
 *
 * @remarks
 * Derived from {@link CreateProductDto} with `Partial`; the update schema also
 * requires at least one property at runtime.
 *
 * @public
 */
export type UpdateProductDto = Partial<CreateProductDto>;

/**
 * Route parameters used to identify a product.
 *
 * @public
 */
export type ProductParamsDto = z.infer<typeof productParamsDto>;

/**
 * Validated query used to retrieve a page of products.
 *
 * @remarks
 * Inferred from {@link paginateProductsQueryDto}, which applies pagination and
 * sorting defaults before the service receives this value.
 *
 * @example
 * ```ts
 * const query: PaginateProductsQueryDto = {
 *   page: 1,
 *   limit: 20,
 *   sortBy: 'createdAt',
 *   sortOrder: 'DESC',
 * };
 * ```
 *
 * @public
 */
type PaginateProductsSchema = z.infer<typeof paginateProductsQueryDto>;

export type PaginateProductsQueryDto = Omit<PaginateProductsSchema, 'search'> &
  Partial<Pick<PaginateProductsSchema, 'search'>>;

/**
 * Serialized product returned by the public API.
 *
 * @remarks
 * Date fields use ISO 8601 strings after JSON serialization.
 *
 * @public
 */
export type ProductDto = {
  /** Stable product identifier. */
  id: number;
  /** Display name of the product. */
  name: string;
  /** Optional long-form product description. */
  description: string | null;
  /** Positive product price. */
  price: number;
  /** Whether the product is available for use. */
  enabled: boolean;
  /** ISO 8601 timestamp for when the product was created. */
  createdAt: string;
  /** ISO 8601 timestamp for the most recent update. */
  updatedAt: string;
};

/**
 * Pagination metadata returned with a product collection.
 *
 * @public
 */
export type ProductPaginationMeta = {
  /** Current one-based page number. */
  page: number;
  /** Number of products requested per page. */
  limit: number;
  /** Total number of products that match the query. */
  total: number;
  /** Number of pages available for the current query. */
  totalPages: number;
};

/**
 * Page of products returned by the product service.
 *
 * @public
 */
export type PaginatedProducts = {
  /** Products in the requested page. */
  data: Product[];
  /** Pagination state for the requested collection. */
  meta: ProductPaginationMeta;
};

/**
 * Product data used by the deterministic database seed.
 *
 * @internal
 */
export type SeedProduct = {
  /** Generated product name. */
  name: string;
  /** Generated product description. */
  description: string;
  /** Generated price. */
  price: number;
  /** Whether the generated product is enabled. */
  enabled: boolean;
};
