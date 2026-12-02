import { afterEach, describe, expect, it } from '@rstest/core';
import { cleanup, render, screen } from '@testing-library/react';

import { LOADING_SPIN_PROPS, Loading } from '~/components/feedback/Loading';
import { LoadingScreen } from '~/components/feedback/LoadingScreen';

describe('Loading', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows only the spinner icon, without text', () => {
    const { container } = render(<Loading />);

    expect(screen.getByRole('img', { name: 'loading' })).toBeInTheDocument();
    expect(container).toHaveTextContent('');
  });

  it('centers the same spinner on loading screens', () => {
    render(<LoadingScreen />);

    expect(screen.getByRole('img', { name: 'loading' })).toBeInTheDocument();
  });

  it('exposes the same spinner as props', () => {
    expect(LOADING_SPIN_PROPS).toMatchObject({ size: 'large' });
    expect(LOADING_SPIN_PROPS).not.toHaveProperty('description');
  });
});
