import { useSnapshot } from 'valtio';

import { productsActions, productsStore } from '~/stores/products.store';

/** Reactive view of the products store plus the actions that change it. */
export const useProducts = () => {
  const state = useSnapshot(productsStore);

  return { ...state, actions: productsActions };
};
