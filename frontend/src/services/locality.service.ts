import { api } from '~/services/api';
import type { Locality, LocalityInput } from '~/types/locality';

export const localityService = {
  async findAll(): Promise<Locality[]> {
    const { data } = await api.get<Locality[]>('/localities');

    return data;
  },

  async create(input: LocalityInput): Promise<Locality> {
    const { data } = await api.post<Locality>('/localities', input);

    return data;
  },

  async update(id: number, input: LocalityInput): Promise<Locality> {
    const { data } = await api.patch<Locality>(`/localities/${id}`, input);

    return data;
  },

  async remove(id: number): Promise<void> {
    await api.delete(`/localities/${id}`);
  },
};
