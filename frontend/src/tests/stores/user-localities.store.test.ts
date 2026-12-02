import { beforeEach, describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  userLocalityService: {
    findAll: rs.fn(),
    add: rs.fn(),
    remove: rs.fn(),
  },
}));

rs.mock('~/services/user-locality.service', () => ({
  userLocalityService: mocks.userLocalityService,
}));

import { userLocalitiesActions, userLocalitiesStore } from '~/stores/user-localities.store';

const locality = (id: number) => ({
  id,
  name: `L${id}`,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
});

describe('user localities store', () => {
  beforeEach(() => {
    rs.resetAllMocks();
    userLocalitiesActions.reset();
  });

  it("loads the user's locality IDs", async () => {
    mocks.userLocalityService.findAll.mockResolvedValue([locality(3), locality(1)]);

    await userLocalitiesActions.fetch();

    expect(userLocalitiesStore.status).toBe('success');
    expect(userLocalitiesStore.ids).toEqual([1, 3]);
  });

  it('stores the error message when loading fails', async () => {
    mocks.userLocalityService.findAll.mockRejectedValue(new Error('offline'));

    await userLocalitiesActions.fetch();

    expect(userLocalitiesStore.status).toBe('error');
    expect(userLocalitiesStore.error).toBe('offline');
  });

  it('links the new localities and unlinks the ones left out', async () => {
    userLocalitiesStore.ids = [1, 2];
    mocks.userLocalityService.add.mockResolvedValue([1, 2, 3]);
    mocks.userLocalityService.remove.mockResolvedValue([3, 2]);

    await userLocalitiesActions.save([2, 3]);

    expect(mocks.userLocalityService.add).toHaveBeenCalledWith([3]);
    expect(mocks.userLocalityService.remove).toHaveBeenCalledWith([1]);
    expect(userLocalitiesStore.ids).toEqual([2, 3]);
  });

  it('skips the API when nothing changed', async () => {
    userLocalitiesStore.ids = [1, 2];

    await userLocalitiesActions.save([2, 1]);

    expect(mocks.userLocalityService.add).not.toHaveBeenCalled();
    expect(mocks.userLocalityService.remove).not.toHaveBeenCalled();
  });

  it('keeps the saved IDs when linking fails', async () => {
    userLocalitiesStore.ids = [1];
    mocks.userLocalityService.add.mockRejectedValue(new Error('nope'));

    await expect(userLocalitiesActions.save([1, 2])).rejects.toThrow('nope');
    expect(userLocalitiesStore.ids).toEqual([1]);
  });

  it('forgets a deleted locality', () => {
    userLocalitiesStore.ids = [1, 2];

    userLocalitiesActions.forget(1);

    expect(userLocalitiesStore.ids).toEqual([2]);
  });
});
