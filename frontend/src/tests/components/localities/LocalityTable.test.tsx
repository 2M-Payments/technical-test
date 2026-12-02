import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, fireEvent, screen } from '@testing-library/react';

import { LocalityTable } from '~/components/localities/LocalityTable';
import { renderWithProviders } from '~/tests/helpers';
import type { Locality } from '~/types/locality';

const makeLocality = (id: number, name: string): Locality => ({
  id,
  name,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
});

const renderTable = (localities: Locality[], onEdit = rs.fn()) =>
  renderWithProviders(
    <LocalityTable
      localities={localities}
      isLoading={false}
      onEdit={onEdit}
      onDelete={rs.fn()}
    />,
  );

describe('LocalityTable', () => {
  afterEach(() => {
    cleanup();
  });

  it('lists localities without the user link switch', async () => {
    const onEdit = rs.fn();
    renderTable([makeLocality(1, 'Brasil'), makeLocality(2, 'Inglaterra')], onEdit);

    expect(screen.getByText('Brasil')).toBeInTheDocument();
    expect(screen.queryByRole('switch')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ações de Inglaterra' }));
    fireEvent.click(await screen.findByText('Editar'));

    expect(onEdit).toHaveBeenCalledWith(makeLocality(2, 'Inglaterra'));
  });

  it('shows an empty state without localities', () => {
    renderTable([]);

    expect(screen.getByText(/Nenhuma localidade cadastrada/)).toBeInTheDocument();
  });
});
