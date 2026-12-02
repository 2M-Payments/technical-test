import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';

const mocks = rs.hoisted(() => ({
  authService: {
    getSession: rs.fn(),
    signIn: rs.fn(),
    signUp: rs.fn(),
    signOut: rs.fn(),
  },
  setUnauthorizedHandler: rs.fn(),
  userService: { updateMe: rs.fn() },
}));

rs.mock('~/services/auth.service', () => ({ authService: mocks.authService }));
rs.mock('~/services/user.service', () => ({ userService: mocks.userService }));
rs.mock('~/services/api', () => ({
  setUnauthorizedHandler: mocks.setUnauthorizedHandler,
}));

import { AuthProvider } from '~/contexts/AuthContext';
import { useAuth } from '~/hooks/auth/useAuth';

const user = {
  id: 'user-1',
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  emailVerified: false,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

let auth: ReturnType<typeof useAuth>;

const Probe = () => {
  auth = useAuth();

  return (
    <p>
      {auth.status}:{auth.user?.name ?? 'anonymous'}
    </p>
  );
};

const renderProvider = () =>
  render(
    <AuthProvider>
      <Probe />
    </AuthProvider>,
  );

describe('AuthProvider', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('restores the user from the current session', async () => {
    mocks.authService.getSession.mockResolvedValue({ session: {}, user });

    renderProvider();

    expect(screen.getByText('loading:anonymous')).toBeInTheDocument();
    expect(await screen.findByText('authenticated:Ada Lovelace')).toBeInTheDocument();
  });

  it('is unauthenticated without a session or when the lookup fails', async () => {
    mocks.authService.getSession.mockResolvedValue(null);
    renderProvider();
    expect(await screen.findByText('unauthenticated:anonymous')).toBeInTheDocument();
    cleanup();

    mocks.authService.getSession.mockRejectedValue(new Error('offline'));
    renderProvider();
    expect(await screen.findByText('unauthenticated:anonymous')).toBeInTheDocument();
  });

  it('signs in, signs up and signs out', async () => {
    mocks.authService.getSession.mockResolvedValue(null);
    mocks.authService.signIn.mockResolvedValue(user);
    mocks.authService.signUp.mockResolvedValue({ ...user, name: 'Grace' });
    mocks.authService.signOut.mockResolvedValue(undefined);
    renderProvider();
    await screen.findByText('unauthenticated:anonymous');

    await act(() => auth.signIn({ email: user.email, password: 'password1234' }));
    expect(screen.getByText('authenticated:Ada Lovelace')).toBeInTheDocument();

    await act(() =>
      auth.signUp({ name: 'Grace', email: 'g@example.com', password: 'x'.repeat(8) }),
    );
    expect(screen.getByText('authenticated:Grace')).toBeInTheDocument();

    await act(() => auth.signOut());
    expect(screen.getByText('unauthenticated:anonymous')).toBeInTheDocument();
  });

  it('updates the profile of the signed-in user', async () => {
    mocks.authService.getSession.mockResolvedValue({ session: {}, user });
    mocks.userService.updateMe.mockResolvedValue({ ...user, name: 'Ada King' });
    renderProvider();
    await screen.findByText('authenticated:Ada Lovelace');

    const updated = await act(() => auth.updateProfile({ name: 'Ada King' }));

    expect(mocks.userService.updateMe).toHaveBeenCalledWith({ name: 'Ada King' });
    expect(updated.name).toBe('Ada King');
    expect(screen.getByText('authenticated:Ada King')).toBeInTheDocument();
  });

  it('signs the user out locally when the API reports the session expired', async () => {
    mocks.authService.getSession.mockResolvedValue({ session: {}, user });
    renderProvider();
    await screen.findByText('authenticated:Ada Lovelace');

    const onUnauthorized = mocks.setUnauthorizedHandler.mock.calls.at(-1)?.[0];
    act(() => onUnauthorized());

    await waitFor(() =>
      expect(screen.getByText('unauthenticated:anonymous')).toBeInTheDocument(),
    );
  });

  it('requires the provider', () => {
    const consoleError = rs.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<Probe />)).toThrow('useAuth must be used within an AuthProvider.');
    consoleError.mockRestore();
  });
});
