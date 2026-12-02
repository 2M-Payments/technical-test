import { Empty, Table } from "antd";

import { LOADING_SPIN_PROPS } from "~/components/feedback/Loading";

import {
  useProductTable,
  type UseProductTableOptions,
} from "~/hooks/products/useProductTable";
import type { Product } from "~/types/product";

type ProductTableProps = UseProductTableOptions & {
  products: Product[];
  isLoading: boolean;
};

/** Current page of products; sorting and paging happen on the server. */
export const ProductTable = ({
  products,
  isLoading,
  ...options
}: ProductTableProps) => {
  const { columns, rowSelection, pagination, handleChange } =
    useProductTable(options);

  return (
    <Table<Product>
      rowKey="id"
      dataSource={products}
      columns={columns}
      bordered
      size="medium"
      rowSelection={rowSelection}
      pagination={pagination}
      loading={{ spinning: isLoading, ...LOADING_SPIN_PROPS }}
      onChange={handleChange}
      locale={{
        emptyText: (
          <Empty description="Nenhum produto encontrado. Ajuste a busca ou cadastre um novo produto." />
        ),
      }}
    />
  );
};
