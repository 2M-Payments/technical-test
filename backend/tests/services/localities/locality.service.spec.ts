import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

rs.mock('@rsbuild/core', () => ({
  logger: { error: rs.fn() },
}));

rs.mock('typeorm', () => {
  const decorator = (): (() => undefined) => () => undefined;

  return {
    Column: decorator,
    CreateDateColumn: decorator,
    Entity: decorator,
    PrimaryGeneratedColumn: decorator,
    UpdateDateColumn: decorator,
  };
});

import { LocalityService } from '~/services/localities/locality.service';

const locality = {
  createdAt: new Date(),
  id: 1,
  name: 'São Paulo',
  updatedAt: new Date(),
};

const createService = () => {
  const repository = {
    create: rs.fn().mockReturnValue(locality),
    find: rs.fn(),
    findOneBy: rs.fn(),
    remove: rs.fn(),
    save: rs.fn(),
  };
  const service = new LocalityService({
    dataSource: { getRepository: rs.fn().mockReturnValue(repository) },
  } as never);

  return { repository, service };
};

describe('LocalityService', () => {
  it('lists localities ordered by name', async () => {
    const { repository, service } = createService();
    repository.find.mockResolvedValue([locality]);

    await expect(service.findAll()).resolves.toEqual([locality]);
    expect(repository.find).toHaveBeenCalledWith({ order: { name: 'ASC' } });
  });

  it('creates and updates a locality', async () => {
    const { repository, service } = createService();
    repository.save.mockResolvedValue(locality);

    await expect(service.create({ name: 'São Paulo' })).resolves.toEqual(
      locality,
    );
    expect(repository.create).toHaveBeenCalledWith({ name: 'São Paulo' });

    repository.findOneBy.mockResolvedValue(locality);
    await expect(service.update(1, { name: 'Santos' })).resolves.toEqual(
      locality,
    );
    expect(repository.save).toHaveBeenLastCalledWith(
      expect.objectContaining({ name: 'Santos' }),
    );
  });

  it('removes an existing locality and returns false when it does not exist', async () => {
    const { repository, service } = createService();
    repository.findOneBy
      .mockResolvedValueOnce(locality)
      .mockResolvedValue(null);

    await expect(service.remove(1)).resolves.toBe(true);
    expect(repository.remove).toHaveBeenCalledWith(locality);
    await expect(service.remove(2)).resolves.toBe(false);
  });
});
