import type { SortOrder } from '~/types/api';

export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProductInput = {
  name: string;
  description?: string;
  price: number;
  enabled?: boolean;
};

export type UpdateProductInput = Partial<ProductInput>;

export type ProductSortBy = 'createdAt' | 'updatedAt' | 'name' | 'price' | 'enabled';

export type ProductQuery = {
  page: number;
  limit: number;
  search?: string;
  sortBy: ProductSortBy;
  sortOrder: SortOrder;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PaginatedProducts = {
  data: Product[];
  meta: PaginationMeta;
};
