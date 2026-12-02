import { proxy } from 'valtio';

import { userLocalityService } from '~/services/user-locality.service';
import type { LoadStatus } from '~/types/api';
import { getErrorMessage } from '~/utils/errors';

export type UserLocalitiesState = {
  /** IDs of the localities linked to the signed-in user, ascending. */
  ids: number[];
  status: LoadStatus;
  error: string | null;
};

const createInitialState = (): UserLocalitiesState => ({
  ids: [],
  status: 'idle',
  error: null,
});

export const userLocalitiesStore = proxy<UserLocalitiesState>(createInitialState());

const sortIds = (ids: number[]): number[] => [...ids].sort((a, b) => a - b);

export const userLocalitiesActions = {
  async fetch(): Promise<void> {
    userLocalitiesStore.status = 'loading';
    userLocalitiesStore.error = null;

    try {
      const localities = await userLocalityService.findAll();

      userLocalitiesStore.ids = sortIds(localities.map(({ id }) => id));
      userLocalitiesStore.status = 'success';
    } catch (error) {
      userLocalitiesStore.status = 'error';
      userLocalitiesStore.error = getErrorMessage(error);
    }
  },

  /**
   * Makes the user's localities exactly `nextIds` through the link endpoints:
   * links the new ones and unlinks the ones left out.
   */
  async save(nextIds: readonly number[]): Promise<void> {
    const current = new Set(userLocalitiesStore.ids);
    const next = new Set(nextIds);
    const toAdd = [...next].filter((id) => !current.has(id));
    const toRemove = [...current].filter((id) => !next.has(id));

    if (toAdd.length > 0) {
      userLocalitiesStore.ids = sortIds(await userLocalityService.add(toAdd));
    }

    if (toRemove.length > 0) {
      userLocalitiesStore.ids = sortIds(await userLocalityService.remove(toRemove));
    }
  },

  /** Drops a locality that no longer exists. */
  forget(id: number): void {
    userLocalitiesStore.ids = userLocalitiesStore.ids.filter((localityId) => localityId !== id);
  },

  reset(): void {
    Object.assign(userLocalitiesStore, createInitialState());
  },
};
