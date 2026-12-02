import { useSnapshot } from 'valtio';

import { userLocalitiesActions, userLocalitiesStore } from '~/stores/user-localities.store';

/** Reactive view of the signed-in user's localities plus its actions. */
export const useUserLocalities = () => {
  const state = useSnapshot(userLocalitiesStore);

  return { ...state, actions: userLocalitiesActions };
};
