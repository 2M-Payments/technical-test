import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react';

import { ProductFormDialog } from '~/components/products/ProductFormDialog';
import { renderWithProviders } from '~/tests/helpers';
import type { Product } from '~/types/product';

const product: Product = {
  id: 7,
  name: 'Mouse',
  description: 'Sem fio',
  price: 99.9,
  enabled: true,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

describe('ProductFormDialog', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows validation errors instead of submitting an empty product', async () => {
    const onSubmit = rs.fn();
    renderWithProviders(<ProductFormDialog onSubmit={onSubmit} onClose={rs.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Criar produto' }));

    expect(await screen.findByText('Informe o nome.')).toBeInTheDocument();
    expect(screen.getByText('Informe o preço.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the edited product', async () => {
    const onSubmit = rs.fn().mockResolvedValue(undefined);
    renderWithProviders(
      <ProductFormDialog product={product} onSubmit={onSubmit} onClose={rs.fn()} />,
    );

    expect(screen.getByText('Editar produto')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Mouse Pro' } });
    fireEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'Mouse Pro',
        description: 'Sem fio',
        price: 99.9,
        enabled: true,
      }),
    );
  });

  it('closes on cancel', () => {
    const onClose = rs.fn();
    renderWithProviders(<ProductFormDialog onSubmit={rs.fn()} onClose={onClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(onClose).toHaveBeenCalled();
  });
});
