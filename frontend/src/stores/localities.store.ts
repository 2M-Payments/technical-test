import { proxy, ref } from 'valtio';

import type { Ref } from '~/stores/ref';
import { localityService } from '~/services/locality.service';
import { userLocalitiesActions } from '~/stores/user-localities.store';
import type { LoadStatus } from '~/types/api';
import type { Locality, LocalityInput } from '~/types/locality';
import { getErrorMessage } from '~/utils/errors';

export type LocalitiesState = {
  /** Every locality, sorted by name; replaced as a whole. */
  items: Ref<Locality[]>;
  status: LoadStatus;
  error: string | null;
};

const createInitialState = (): LocalitiesState => ({
  items: ref([]),
  status: 'idle',
  error: null,
});

export const localitiesStore = proxy<LocalitiesState>(createInitialState());

const sortByName = (localities: Locality[]): Locality[] =>
  [...localities].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

const setItems = (localities: Locality[]): void => {
  localitiesStore.items = ref(sortByName(localities));
};

export const localitiesActions = {
  async fetch(): Promise<void> {
    localitiesStore.status = 'loading';
    localitiesStore.error = null;

    try {
      setItems(await localityService.findAll());
      localitiesStore.status = 'success';
    } catch (error) {
      localitiesStore.status = 'error';
      localitiesStore.error = getErrorMessage(error);
    }
  },

  async create(input: LocalityInput): Promise<Locality> {
    const locality = await localityService.create(input);
    setItems([...localitiesStore.items, locality]);

    return locality;
  },

  async update(id: number, input: LocalityInput): Promise<Locality> {
    const locality = await localityService.update(id, input);
    setItems(
      localitiesStore.items.map((item) => (item.id === id ? locality : item)),
    );

    return locality;
  },

  async remove(id: number): Promise<void> {
    await localityService.remove(id);
    setItems(localitiesStore.items.filter((item) => item.id !== id));
    userLocalitiesActions.forget(id);
  },

  reset(): void {
    Object.assign(localitiesStore, createInitialState());
  },
};
