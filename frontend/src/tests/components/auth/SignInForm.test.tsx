import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react';

import * as reactRouter from 'react-router-dom' with { rstest: 'importActual' };

const mocks = rs.hoisted(() => ({ signIn: rs.fn(), navigate: rs.fn() }));

rs.mock('~/hooks/auth/useAuth', () => ({ useAuth: () => ({ signIn: mocks.signIn }) }));
rs.mock('react-router-dom', () => ({
  ...reactRouter,
  useNavigate: () => mocks.navigate,
}));

import { SignInForm } from '~/components/auth/SignInForm';
import { renderWithProviders } from '~/tests/helpers';

const fillAndSubmit = () => {
  fireEvent.change(screen.getByLabelText('E-mail'), {
    target: { value: 'ada@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Senha'), {
    target: { value: 'password1234' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));
};

describe('SignInForm', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('requires the e-mail and password', async () => {
    renderWithProviders(<SignInForm />);

    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByText('Informe o e-mail.')).toBeInTheDocument();
    expect(screen.getByText('Informe a senha.')).toBeInTheDocument();
    expect(mocks.signIn).not.toHaveBeenCalled();
  });

  it('signs in and opens the products page', async () => {
    mocks.signIn.mockResolvedValue(undefined);
    renderWithProviders(<SignInForm />);

    fillAndSubmit();

    await waitFor(() =>
      expect(mocks.signIn).toHaveBeenCalledWith({
        email: 'ada@example.com',
        password: 'password1234',
      }),
    );
    expect(mocks.navigate).toHaveBeenCalledWith('/products', { replace: true });
  });

  it('shows the error when signing in fails', async () => {
    mocks.signIn.mockRejectedValue(new Error('Invalid email or password'));
    renderWithProviders(<SignInForm />);

    fillAndSubmit();

    expect(await screen.findByText('Invalid email or password')).toBeInTheDocument();
    expect(mocks.navigate).not.toHaveBeenCalled();
  });
});
