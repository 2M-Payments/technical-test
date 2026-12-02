import { proxy, ref } from 'valtio';

import type { Ref } from '~/stores/ref';
import { productService } from '~/services/product.service';
import type { LoadStatus, SortOrder } from '~/types/api';
import type {
  PaginationMeta,
  Product,
  ProductInput,
  ProductQuery,
  ProductSortBy,
  UpdateProductInput,
} from '~/types/product';
import { getErrorMessage } from '~/utils/errors';

export type ProductsState = {
  /** Rows of the current page; replaced as a whole, so kept out of the proxy. */
  items: Ref<Product[]>;
  meta: PaginationMeta;
  query: ProductQuery;
  selectedIds: number[];
  status: LoadStatus;
  error: string | null;
};

export const DEFAULT_PRODUCT_QUERY: ProductQuery = {
  page: 1,
  limit: 10,
  search: '',
  sortBy: 'createdAt',
  sortOrder: 'DESC',
};

const createInitialState = (): ProductsState => ({
  items: ref([]),
  meta: { page: 1, limit: DEFAULT_PRODUCT_QUERY.limit, total: 0, totalPages: 0 },
  query: { ...DEFAULT_PRODUCT_QUERY },
  selectedIds: [],
  status: 'idle',
  error: null,
});

export const productsStore = proxy<ProductsState>(createInitialState());

// Only the latest request may write the page, so a slow response for an old
// query never overwrites a newer one.
let latestRequestId = 0;

const fetchProducts = async (): Promise<void> => {
  const requestId = ++latestRequestId;

  productsStore.status = 'loading';
  productsStore.error = null;

  try {
    const { data, meta } = await productService.paginate({
      ...productsStore.query,
    });

    if (requestId !== latestRequestId) return;

    // Deleting the last rows of the last page leaves it empty: step back.
    if (data.length === 0 && meta.totalPages > 0 && meta.page > meta.totalPages) {
      productsStore.query.page = meta.totalPages;
      return fetchProducts();
    }

    productsStore.items = ref(data);
    productsStore.meta = meta;
    productsStore.status = 'success';
  } catch (error) {
    if (requestId !== latestRequestId) return;

    productsStore.status = 'error';
    productsStore.error = getErrorMessage(error);
  }
};

const changeQuery = (patch: Partial<ProductQuery>): Promise<void> => {
  Object.assign(productsStore.query, patch);
  productsStore.selectedIds = [];

  return fetchProducts();
};

export const productsActions = {
  fetch: fetchProducts,

  setPage: (page: number) => changeQuery({ page }),

  setLimit: (limit: number) => changeQuery({ limit, page: 1 }),

  setSearch: (search: string) => changeQuery({ search, page: 1 }),

  setSort: (sortBy: ProductSortBy, sortOrder: SortOrder) =>
    changeQuery({ sortBy, sortOrder, page: 1 }),

  setSelectedIds(ids: number[]): void {
    productsStore.selectedIds = ids;
  },

  clearSelection(): void {
    productsStore.selectedIds = [];
  },

  async create(input: ProductInput): Promise<Product> {
    const product = await productService.create(input);
    await fetchProducts();

    return product;
  },

  async update(id: number, input: UpdateProductInput): Promise<Product> {
    const product = await productService.update(id, input);

    productsStore.items = ref(
      productsStore.items.map((item) => (item.id === id ? product : item)),
    );

    return product;
  },

  async remove(id: number): Promise<void> {
    await productService.remove(id);
    productsStore.selectedIds = productsStore.selectedIds.filter(
      (selectedId) => selectedId !== id,
    );
    await fetchProducts();
  },

  async removeSelected(): Promise<number> {
    const deleted = await productService.removeMany([
      ...productsStore.selectedIds,
    ]);

    productsStore.selectedIds = [];
    await fetchProducts();

    return deleted;
  },

  reset(): void {
    latestRequestId++;
    Object.assign(productsStore, createInitialState());
  },
};
