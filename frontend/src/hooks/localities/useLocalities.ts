import { useSnapshot } from 'valtio';

import { localitiesActions, localitiesStore } from '~/stores/localities.store';

/** Reactive view of the localities store plus the actions that change it. */
export const useLocalities = () => {
  const state = useSnapshot(localitiesStore);

  return { ...state, actions: localitiesActions };
};
