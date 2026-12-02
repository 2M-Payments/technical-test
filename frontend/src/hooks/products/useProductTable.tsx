import { DeleteOutlined, EditOutlined, MoreOutlined } from '@ant-design/icons';
import { Button, Dropdown, Tooltip, Typography, type TableProps } from 'antd';
import type { SortOrder as AntSortOrder } from 'antd/es/table/interface';

import { ProductStatusTag } from '~/components/products/ProductStatusTag';
import type { SortOrder } from '~/types/api';
import type {
  PaginationMeta,
  Product,
  ProductSortBy,
} from '~/types/product';
import { formatCurrency, formatDateTime } from '~/utils/format';

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

const SORTABLE_KEYS: readonly string[] = ['name', 'price', 'enabled', 'createdAt'];

const isSortKey = (key: unknown): key is ProductSortBy =>
  typeof key === 'string' && SORTABLE_KEYS.includes(key);

export const toAntSortOrder = (order: SortOrder): AntSortOrder =>
  order === 'ASC' ? 'ascend' : 'descend';

export type UseProductTableOptions = {
  meta: PaginationMeta;
  sortBy: ProductSortBy;
  sortOrder: SortOrder;
  selectedIds: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onSortChange: (sortBy: ProductSortBy, sortOrder: SortOrder) => void;
  onSelectionChange: (ids: number[]) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
};

/**
 * Table configuration for the products page. Sorting and pagination happen on
 * the server, so the table only reports what the user asked for.
 */
export const useProductTable = ({
  meta,
  sortBy,
  sortOrder,
  selectedIds,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onSelectionChange,
  onEdit,
  onDelete,
}: UseProductTableOptions) => {
  const sortOrderOf = (key: ProductSortBy): AntSortOrder =>
    sortBy === key ? toAntSortOrder(sortOrder) : null;

  const columns: TableProps<Product>['columns'] = [
    {
      key: 'name',
      dataIndex: 'name',
      title: 'Nome',
      sorter: true,
      sortOrder: sortOrderOf('name'),
      width: 240,
      ellipsis: true,
    },
    {
      key: 'description',
      dataIndex: 'description',
      title: 'Descrição',
      ellipsis: { showTitle: false },
      render: (description: string | null) =>
        description ? (
          <Tooltip title={description} placement="topLeft">
            <Typography.Text type="secondary">{description}</Typography.Text>
          </Tooltip>
        ) : (
          <Typography.Text type="secondary" aria-label="Sem descrição">
            —
          </Typography.Text>
        ),
    },
    {
      key: 'price',
      dataIndex: 'price',
      title: 'Preço',
      align: 'right',
      width: 160,
      sorter: true,
      sortOrder: sortOrderOf('price'),
      render: (price: number) => formatCurrency(price),
    },
    {
      key: 'enabled',
      dataIndex: 'enabled',
      title: 'Status',
      width: 120,
      sorter: true,
      sortOrder: sortOrderOf('enabled'),
      render: (enabled: boolean) => <ProductStatusTag enabled={enabled} />,
    },
    {
      key: 'createdAt',
      dataIndex: 'createdAt',
      title: 'Criado em',
      width: 180,
      sorter: true,
      sortOrder: sortOrderOf('createdAt'),
      render: (createdAt: string) => (
        <Typography.Text type="secondary">{formatDateTime(createdAt)}</Typography.Text>
      ),
    },
    {
      key: 'actions',
      title: <span className="sr-only">Ações</span>,
      width: 64,
      align: 'right',
      render: (_, product) => (
        <Dropdown
          trigger={['click']}
          menu={{
            items: [
              { key: 'edit', icon: <EditOutlined />, label: 'Editar' },
              { type: 'divider' },
              { key: 'delete', icon: <DeleteOutlined />, label: 'Excluir', danger: true },
            ],
            onClick: ({ key }) => {
              if (key === 'edit') onEdit(product);
              if (key === 'delete') onDelete(product);
            },
          }}
        >
          <Button
            type="text"
            icon={<MoreOutlined />}
            aria-label={`Ações de ${product.name}`}
          />
        </Dropdown>
      ),
    },
  ];

  const rowSelection: TableProps<Product>['rowSelection'] = {
    selectedRowKeys: [...selectedIds],
    onChange: (keys) => onSelectionChange(keys.map(Number)),
  };

  const pagination: TableProps<Product>['pagination'] = {
    current: meta.page,
    pageSize: meta.limit,
    total: meta.total,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
    showSizeChanger: true,
    showTotal: (total, [first, last]) => `${first}–${last} de ${total}`,
  };

  const handleChange: TableProps<Product>['onChange'] = (
    { current, pageSize },
    _filters,
    sorter,
    { action },
  ) => {
    if (action === 'sort') {
      const { columnKey, order } = Array.isArray(sorter) ? sorter[0] : sorter;

      // The API always sorts, so the "unsorted" step of antd's cycle means ascending.
      if (isSortKey(columnKey)) {
        onSortChange(columnKey, order === 'descend' ? 'DESC' : 'ASC');
      }
      return;
    }

    if (pageSize && pageSize !== meta.limit) {
      onPageSizeChange(pageSize);
    } else if (current && current !== meta.page) {
      onPageChange(current);
    }
  };

  return { columns, rowSelection, pagination, handleChange };
};
