import { api } from '~/services/api';
import type {
  PaginatedProducts,
  Product,
  ProductInput,
  ProductQuery,
  UpdateProductInput,
} from '~/types/product';

export const productService = {
  async paginate(query: ProductQuery): Promise<PaginatedProducts> {
    const { data } = await api.get<PaginatedProducts>('/products', {
      params: { ...query, search: query.search || undefined },
    });

    return data;
  },

  async create(input: ProductInput): Promise<Product> {
    const { data } = await api.post<Product>('/products', input);

    return data;
  },

  async update(id: number, input: UpdateProductInput): Promise<Product> {
    const { data } = await api.patch<Product>(`/products/${id}`, input);

    return data;
  },

  async remove(id: number): Promise<void> {
    await api.delete(`/products/${id}`);
  },

  async removeMany(ids: number[]): Promise<number> {
    const { data } = await api.delete<{ deleted: number }>('/products/bulk', {
      data: { ids },
    });

    return data.deleted;
  },
};
