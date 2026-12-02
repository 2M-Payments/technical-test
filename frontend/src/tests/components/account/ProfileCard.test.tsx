import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react';

const mocks = rs.hoisted(() => ({
  updateProfile: rs.fn(),
  notify: { success: rs.fn(), error: rs.fn() },
  localities: {
    items: [
      { id: 1, name: 'Brasil', createdAt: '', updatedAt: '' },
      { id: 2, name: 'Inglaterra', createdAt: '', updatedAt: '' },
    ],
    status: 'success',
    error: null as string | null,
    actions: { fetch: rs.fn() },
  },
  userLocalities: {
    ids: [2],
    status: 'success',
    error: null as string | null,
    actions: { fetch: rs.fn(), save: rs.fn() },
  },
}));

const user = {
  id: 'user-1',
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  emailVerified: false,
  image: null,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

rs.mock('~/hooks/auth/useAuth', () => ({
  useAuth: () => ({ user, updateProfile: mocks.updateProfile }),
}));
rs.mock('~/hooks/common/useNotify', () => ({ useNotify: () => mocks.notify }));
rs.mock('~/hooks/localities/useLocalities', () => ({ useLocalities: () => mocks.localities }));
rs.mock('~/hooks/account/useUserLocalities', () => ({
  useUserLocalities: () => mocks.userLocalities,
}));

import { ProfileCard } from '~/components/account/ProfileCard';
import { renderWithProviders } from '~/tests/helpers';

const saveButton = () => screen.getByRole('button', { name: /Salvar dados/ });

const chooseLocality = async (name: string) => {
  fireEvent.mouseDown(screen.getByLabelText('Localidades'));
  fireEvent.click(await screen.findByTitle(name));
};

describe('ProfileCard', () => {
  beforeEach(() => {
    rs.resetAllMocks();
    mocks.localities.status = 'success';
    mocks.localities.error = null;
  });

  afterEach(() => {
    cleanup();
  });

  it('loads and shows the personal data with the email locked', () => {
    renderWithProviders(<ProfileCard />);

    expect(mocks.localities.actions.fetch).toHaveBeenCalled();
    expect(mocks.userLocalities.actions.fetch).toHaveBeenCalled();
    expect(screen.getByLabelText('Nome')).toHaveValue('Ada Lovelace');
    expect(screen.getByLabelText('E-mail')).toBeDisabled();
    expect(screen.getByText('Inglaterra')).toBeInTheDocument();
    expect(screen.queryByLabelText(/foto/i)).not.toBeInTheDocument();
    expect(saveButton()).toBeDisabled();
  });

  it('saves only the localities through the locality endpoints', async () => {
    mocks.userLocalities.actions.save.mockResolvedValue(undefined);
    renderWithProviders(<ProfileCard />);

    await chooseLocality('Brasil');
    await waitFor(() => expect(saveButton()).toBeEnabled());
    fireEvent.click(saveButton());

    await waitFor(() =>
      expect(mocks.userLocalities.actions.save).toHaveBeenCalledWith([2, 1]),
    );
    expect(mocks.updateProfile).not.toHaveBeenCalled();
    expect(mocks.notify.success).toHaveBeenCalledWith('Seus dados foram atualizados.');
  });

  it('saves the name and the localities, each through its own endpoint', async () => {
    mocks.updateProfile.mockResolvedValue({ ...user, name: 'Ada King' });
    mocks.userLocalities.actions.save.mockResolvedValue(undefined);
    renderWithProviders(<ProfileCard />);

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: ' Ada King ' } });
    await chooseLocality('Brasil');
    await waitFor(() => expect(saveButton()).toBeEnabled());
    fireEvent.click(saveButton());

    await waitFor(() =>
      expect(mocks.userLocalities.actions.save).toHaveBeenCalledWith([2, 1]),
    );
    expect(mocks.updateProfile).toHaveBeenCalledWith({ name: 'Ada King' });
  });

  it('reports a failed save', async () => {
    const error = new Error('nope');
    mocks.updateProfile.mockRejectedValue(error);
    renderWithProviders(<ProfileCard />);

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Ada King' } });
    await waitFor(() => expect(saveButton()).toBeEnabled());
    fireEvent.click(saveButton());

    await waitFor(() => expect(mocks.updateProfile).toHaveBeenCalledWith({ name: 'Ada King' }));
    expect(mocks.notify.error).toHaveBeenCalledWith(error);
  });

  it('shows load errors with a retry', () => {
    mocks.localities.status = 'error';
    mocks.localities.error = 'offline';
    renderWithProviders(<ProfileCard />);

    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));

    expect(screen.getByText('offline')).toBeInTheDocument();
    expect(mocks.localities.actions.fetch).toHaveBeenCalledTimes(2);
  });
});
