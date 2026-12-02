import { beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  localityService: {
    findAll: rs.fn(),
    create: rs.fn(),
    update: rs.fn(),
    remove: rs.fn(),
  },
  userLocalitiesActions: { forget: rs.fn() },
}));

rs.mock('~/services/locality.service', () => ({
  localityService: mocks.localityService,
}));
rs.mock('~/stores/user-localities.store', () => ({
  userLocalitiesActions: mocks.userLocalitiesActions,
}));

import { localitiesActions, localitiesStore } from '~/stores/localities.store';
import type { Locality } from '~/types/locality';

const makeLocality = (id: number, name: string): Locality => ({
  id,
  name,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
});

const brasil = makeLocality(1, 'Brasil');
const inglaterra = makeLocality(2, 'Inglaterra');

describe('localities store', () => {
  beforeEach(() => {
    rs.resetAllMocks();
    localitiesActions.reset();
  });

  it('loads every locality, sorted by name', async () => {
    mocks.localityService.findAll.mockResolvedValue([inglaterra, brasil]);

    await localitiesActions.fetch();

    expect(localitiesStore.status).toBe('success');
    expect(localitiesStore.items.map(({ name }) => name)).toEqual(['Brasil', 'Inglaterra']);
  });

  it('stores the error message when loading fails', async () => {
    mocks.localityService.findAll.mockRejectedValue(new Error('offline'));

    await localitiesActions.fetch();

    expect(localitiesStore.status).toBe('error');
    expect(localitiesStore.error).toBe('offline');
  });

  it('adds, renames and removes localities', async () => {
    mocks.localityService.create.mockResolvedValueOnce(inglaterra).mockResolvedValueOnce(brasil);
    mocks.localityService.update.mockResolvedValue({ ...brasil, name: 'Brazil' });

    await localitiesActions.create({ name: 'Inglaterra' });
    await localitiesActions.create({ name: 'Brasil' });
    expect(localitiesStore.items.map(({ name }) => name)).toEqual(['Brasil', 'Inglaterra']);

    await localitiesActions.update(1, { name: 'Brazil' });
    expect(localitiesStore.items.map(({ name }) => name)).toEqual(['Brazil', 'Inglaterra']);

    await localitiesActions.remove(1);
    expect(localitiesStore.items.map(({ id }) => id)).toEqual([2]);
    expect(mocks.userLocalitiesActions.forget).toHaveBeenCalledWith(1);
  });
});
