import { afterEach, describe, expect, it, rs } from '@rstest/core';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

const mocks = rs.hoisted(() => ({ useAuth: rs.fn() }));

rs.mock('~/hooks/auth/useAuth', () => ({ useAuth: mocks.useAuth }));

import { ProtectedRoute } from '~/components/routing/ProtectedRoute';
import { PublicOnlyRoute } from '~/components/routing/PublicOnlyRoute';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/sign-in" element={<p>sign-in page</p>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/products" element={<p>products page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

describe('route guards', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows a loader while the session is being checked', () => {
    mocks.useAuth.mockReturnValue({ status: 'loading' });

    renderAt('/products');

    expect(screen.getByRole('img', { name: 'loading' })).toBeInTheDocument();
  });

  it('sends visitors without a session to the sign-in page', () => {
    mocks.useAuth.mockReturnValue({ status: 'unauthenticated' });

    renderAt('/products');

    expect(screen.getByText('sign-in page')).toBeInTheDocument();
  });

  it('lets signed-in users through and keeps them off the sign-in page', () => {
    mocks.useAuth.mockReturnValue({ status: 'authenticated' });

    renderAt('/products');
    expect(screen.getByText('products page')).toBeInTheDocument();
    cleanup();

    renderAt('/sign-in');
    expect(screen.getByText('products page')).toBeInTheDocument();
  });
});
