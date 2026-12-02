import { useEffect } from 'react';

import { useAuth } from '~/hooks/auth/useAuth';
import { localitiesActions } from '~/stores/localities.store';
import { productsActions } from '~/stores/products.store';

/** Drops cached data as soon as the user signs out or the session expires. */
export const useResetStoresOnSignOut = (): void => {
  const { status } = useAuth();

  useEffect(() => {
    if (status === 'unauthenticated') {
      productsActions.reset();
      localitiesActions.reset();
    }
  }, [status]);
};
