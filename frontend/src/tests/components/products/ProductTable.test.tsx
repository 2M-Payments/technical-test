import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, fireEvent, screen } from '@testing-library/react';

import { ProductTable } from '~/components/products/ProductTable';
import { renderWithProviders } from '~/tests/helpers';
import type { Product } from '~/types/product';

const makeProduct = (id: number, enabled = true): Product => ({
  id,
  name: `Product ${id}`,
  description: null,
  price: id * 10,
  enabled,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
});

const renderTable = (
  products = [{ ...makeProduct(1), description: 'Sem fio, 2.4 GHz' }, makeProduct(2, false)],
) => {
  const handlers = {
    onPageChange: rs.fn(),
    onPageSizeChange: rs.fn(),
    onSortChange: rs.fn(),
    onSelectionChange: rs.fn(),
    onEdit: rs.fn(),
    onDelete: rs.fn(),
  };

  renderWithProviders(
    <ProductTable
      products={products}
      isLoading={false}
      meta={{ page: 1, limit: 10, total: products.length, totalPages: 1 }}
      sortBy="createdAt"
      sortOrder="DESC"
      selectedIds={[]}
      {...handlers}
    />,
  );

  return handlers;
};

describe('ProductTable', () => {
  afterEach(() => {
    cleanup();
  });

  it('lists products with their status, without a details link', () => {
    renderTable();

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('Ativo')).toBeInTheDocument();
    expect(screen.getByText('Inativo')).toBeInTheDocument();
  });

  it('shows the description, or a dash when there is none', () => {
    renderTable();

    expect(screen.getByRole('columnheader', { name: 'Descrição' })).toBeInTheDocument();
    expect(screen.getByText('Sem fio, 2.4 GHz')).toBeInTheDocument();
    expect(screen.getByLabelText('Sem descrição')).toHaveTextContent('—');
  });

  it('reports the selected rows', () => {
    const { onSelectionChange } = renderTable();

    fireEvent.click(screen.getAllByRole('checkbox')[1]);

    expect(onSelectionChange).toHaveBeenCalledWith([1]);
  });

  it('shows an empty state when nothing matches', () => {
    renderTable([]);

    expect(screen.getByText(/Nenhum produto encontrado/)).toBeInTheDocument();
  });
});
