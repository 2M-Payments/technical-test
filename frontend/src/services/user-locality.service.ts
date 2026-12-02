import { api } from '~/services/api';
import type { Locality, UserLocalityIds } from '~/types/locality';

const BASE_PATH = '/users/me/localities';

export const userLocalityService = {
  async findAll(): Promise<Locality[]> {
    const { data } = await api.get<Locality[]>(BASE_PATH);

    return data;
  },

  async add(localityIds: number[]): Promise<number[]> {
    const { data } = await api.post<UserLocalityIds>(BASE_PATH, {
      localityIds,
    });

    return data.localityIds;
  },

  async remove(localityIds: number[]): Promise<number[]> {
    const { data } = await api.delete<UserLocalityIds>(BASE_PATH, {
      data: { localityIds },
    });

    return data.localityIds;
  },
};
