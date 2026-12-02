import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const mocks = rs.hoisted(() => ({
  In: rs.fn((ids: number[]) => ({ ids })),
}));

rs.mock('@rsbuild/core', () => ({
  logger: { error: rs.fn(), info: rs.fn() },
}));
rs.mock('typeorm', () => {
  const decorator = (): (() => undefined) => () => undefined;

  return {
    Column: decorator,
    CreateDateColumn: decorator,
    Entity: decorator,
    In: mocks.In,
    PrimaryColumn: decorator,
    PrimaryGeneratedColumn: decorator,
    UpdateDateColumn: decorator,
  };
});

import { UserLocality } from '~/database/entities/user-locality.entity';
import { UserLocalityService } from '~/services/users/user-locality.service';

const createService = () => {
  const localityRepository = { countBy: rs.fn() };
  const userLocalityRepository = { delete: rs.fn(), insert: rs.fn() };
  const manager = {
    getRepository: rs.fn().mockReturnValue(userLocalityRepository),
  };
  const dataSource = {
    getRepository: rs.fn().mockReturnValue(localityRepository),
    transaction: rs.fn((callback) => callback(manager)),
  };
  const service = new UserLocalityService({ dataSource } as never);

  return {
    dataSource,
    localityRepository,
    manager,
    service,
    userLocalityRepository,
  };
};

describe('UserLocalityService', () => {
  it('replaces a user locality set in a transaction', async () => {
    const {
      dataSource,
      localityRepository,
      manager,
      service,
      userLocalityRepository,
    } = createService();
    localityRepository.countBy.mockResolvedValue(2);

    await expect(service.replace('user-1', [1, 2])).resolves.toEqual([1, 2]);
    expect(localityRepository.countBy).toHaveBeenCalledWith({
      id: { ids: [1, 2] },
    });
    expect(dataSource.transaction).toHaveBeenCalledOnce();
    expect(manager.getRepository).toHaveBeenCalledWith(UserLocality);
    expect(userLocalityRepository.delete).toHaveBeenCalledWith({
      userId: 'user-1',
    });
    expect(userLocalityRepository.insert).toHaveBeenCalledWith([
      { localityId: 1, userId: 'user-1' },
      { localityId: 2, userId: 'user-1' },
    ]);
  });

  it('rejects nonexistent localities without changing the user mapping', async () => {
    const { dataSource, localityRepository, service } = createService();
    localityRepository.countBy.mockResolvedValue(1);

    await expect(service.replace('user-1', [1, 2])).resolves.toBeNull();
    expect(dataSource.transaction).not.toHaveBeenCalled();
  });

  it('allows a user to clear all localities', async () => {
    const { localityRepository, service, userLocalityRepository } =
      createService();

    await expect(service.replace('user-1', [])).resolves.toEqual([]);
    expect(localityRepository.countBy).not.toHaveBeenCalled();
    expect(userLocalityRepository.delete).toHaveBeenCalledWith({
      userId: 'user-1',
    });
    expect(userLocalityRepository.insert).not.toHaveBeenCalled();
  });
});
