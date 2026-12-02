import { describe, expect, it, rs } from '@rstest/core';
import { renderHook } from '@testing-library/react';

import { useProductTable, type UseProductTableOptions } from '~/hooks/products/useProductTable';

const setup = (overrides: Partial<UseProductTableOptions> = {}) => {
  const options: UseProductTableOptions = {
    meta: { page: 2, limit: 10, total: 35, totalPages: 4 },
    sortBy: 'price',
    sortOrder: 'ASC',
    selectedIds: [3],
    onPageChange: rs.fn(),
    onPageSizeChange: rs.fn(),
    onSortChange: rs.fn(),
    onSelectionChange: rs.fn(),
    onEdit: rs.fn(),
    onDelete: rs.fn(),
    ...overrides,
  };
  const { result } = renderHook(() => useProductTable(options));

  return { options, table: result.current };
};

const change = (
  table: ReturnType<typeof setup>['table'],
  pagination: { current?: number; pageSize?: number },
  sorter: { columnKey?: string; order?: 'ascend' | 'descend' | null },
  action: 'paginate' | 'sort',
) =>
  table.handleChange?.(pagination, {}, sorter, { action, currentDataSource: [] });

describe('useProductTable', () => {
  it('shows the server sort on its column only', () => {
    const { table } = setup();
    const sortOrders = Object.fromEntries(
      (table.columns ?? []).map((column) => [column.key, 'sortOrder' in column ? column.sortOrder : undefined]),
    );

    expect(sortOrders).toMatchObject({
      name: null,
      price: 'ascend',
      enabled: null,
      createdAt: null,
    });
    expect(sortOrders.description).toBeUndefined();
  });

  it('mirrors the server pagination and the current selection', () => {
    const { table } = setup();

    expect(table.pagination).toMatchObject({ current: 2, pageSize: 10, total: 35 });
    expect(table.rowSelection?.selectedRowKeys).toEqual([3]);
  });

  it('reports selection changes as product IDs', () => {
    const { options, table } = setup();

    table.rowSelection?.onChange?.([1, '2'], [], { type: 'multiple' });

    expect(options.onSelectionChange).toHaveBeenCalledWith([1, 2]);
  });

  it('turns header clicks into server sort requests', () => {
    const { options, table } = setup();

    change(table, {}, { columnKey: 'name', order: 'ascend' }, 'sort');
    change(table, {}, { columnKey: 'price', order: 'descend' }, 'sort');
    change(table, {}, { columnKey: 'price', order: null }, 'sort');
    change(table, {}, { columnKey: 'enabled', order: 'descend' }, 'sort');
    change(table, {}, { columnKey: 'description', order: 'ascend' }, 'sort');

    expect(options.onSortChange).toHaveBeenNthCalledWith(1, 'name', 'ASC');
    expect(options.onSortChange).toHaveBeenNthCalledWith(2, 'price', 'DESC');
    expect(options.onSortChange).toHaveBeenNthCalledWith(3, 'price', 'ASC');
    expect(options.onSortChange).toHaveBeenNthCalledWith(4, 'enabled', 'DESC');
    expect(options.onSortChange).toHaveBeenCalledTimes(4);
  });

  it('changes page or page size', () => {
    const { options, table } = setup();

    change(table, { current: 3, pageSize: 10 }, {}, 'paginate');
    change(table, { current: 1, pageSize: 50 }, {}, 'paginate');

    expect(options.onPageChange).toHaveBeenCalledWith(3);
    expect(options.onPageSizeChange).toHaveBeenCalledWith(50);
  });
});
