import { beforeEach, describe, expect, it, rs } from '@rstest/core';

const api = rs.hoisted(() => ({
  get: rs.fn(),
  post: rs.fn(),
  patch: rs.fn(),
  delete: rs.fn(),
}));

rs.mock('~/services/api', () => ({ api }));

import { localityService } from '~/services/locality.service';
import { userLocalityService } from '~/services/user-locality.service';

const locality = {
  id: 1,
  name: 'Brasil',
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

describe('localityService', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  it('lists, creates, renames and deletes localities', async () => {
    api.get.mockResolvedValue({ data: [locality] });
    api.post.mockResolvedValue({ data: locality });
    api.patch.mockResolvedValue({ data: { ...locality, name: 'Brazil' } });
    api.delete.mockResolvedValue({ data: undefined });

    await expect(localityService.findAll()).resolves.toEqual([locality]);
    await expect(localityService.create({ name: 'Brasil' })).resolves.toEqual(locality);
    await expect(localityService.update(1, { name: 'Brazil' })).resolves.toMatchObject({
      name: 'Brazil',
    });
    await localityService.remove(1);

    expect(api.get).toHaveBeenCalledWith('/localities');
    expect(api.post).toHaveBeenCalledWith('/localities', { name: 'Brasil' });
    expect(api.patch).toHaveBeenCalledWith('/localities/1', { name: 'Brazil' });
    expect(api.delete).toHaveBeenCalledWith('/localities/1');
  });
});

describe('userLocalityService', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  it("reads and changes the current user's localities", async () => {
    api.get.mockResolvedValue({ data: [locality] });
    api.post.mockResolvedValue({ data: { localityIds: [1, 2] } });
    api.delete.mockResolvedValue({ data: { localityIds: [2] } });

    await expect(userLocalityService.findAll()).resolves.toEqual([locality]);
    await expect(userLocalityService.add([2])).resolves.toEqual([1, 2]);
    await expect(userLocalityService.remove([1])).resolves.toEqual([2]);

    expect(api.post).toHaveBeenCalledWith('/users/me/localities', { localityIds: [2] });
    expect(api.delete).toHaveBeenCalledWith('/users/me/localities', {
      data: { localityIds: [1] },
    });
  });
});
