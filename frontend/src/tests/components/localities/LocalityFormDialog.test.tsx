import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react';

import { LocalityFormDialog } from '~/components/localities/LocalityFormDialog';
import { renderWithProviders } from '~/tests/helpers';

describe('LocalityFormDialog', () => {
  afterEach(() => {
    cleanup();
  });

  it('creates a locality with the trimmed name', async () => {
    const onSubmit = rs.fn().mockResolvedValue(undefined);
    renderWithProviders(<LocalityFormDialog onSubmit={onSubmit} onClose={rs.fn()} />);

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: ' Brasil ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Criar' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ name: 'Brasil' }));
  });

  it('rejects an empty name', async () => {
    const onSubmit = rs.fn();
    renderWithProviders(<LocalityFormDialog onSubmit={onSubmit} onClose={rs.fn()} />);

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Criar' }));

    expect(await screen.findByText('Informe o nome.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('starts from the current name when editing', () => {
    renderWithProviders(
      <LocalityFormDialog
        locality={{ id: 1, name: 'Brasil', createdAt: '', updatedAt: '' }}
        onSubmit={rs.fn()}
        onClose={rs.fn()}
      />,
    );

    expect(screen.getByText('Editar localidade')).toBeInTheDocument();
    expect(screen.getByLabelText('Nome')).toHaveValue('Brasil');
  });
});
