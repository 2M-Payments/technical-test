import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, screen } from '@testing-library/react';

rs.mock('~/hooks/auth/useAuth', () => ({
  useAuth: () => ({ signIn: rs.fn(), signUp: rs.fn() }),
}));

import { SignInPage } from '~/pages/SignInPage';
import { SignUpPage } from '~/pages/SignUpPage';
import { renderWithProviders } from '~/tests/helpers';

describe('auth pages', () => {
  afterEach(() => {
    cleanup();
  });

  it('show the logo and the form without a card or repeated text', () => {
    const { container } = renderWithProviders(<SignInPage />);

    expect(screen.getByRole('img', { name: 'Logo' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Entrar' })).toHaveClass('sr-only');
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeInTheDocument();
    expect(container.querySelector('.ant-card')).toBeNull();
    expect(screen.getByRole('link', { name: 'Criar conta' })).toHaveAttribute('href', '/sign-up');
  });

  it('link the sign-up page back to sign-in', () => {
    renderWithProviders(<SignUpPage />);

    expect(screen.getByRole('heading', { name: 'Criar conta' })).toHaveClass('sr-only');
    expect(screen.queryByText(/Mínimo de/)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/sign-in');
  });
});
