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
  const localityRepository = { countBy: rs.fn(), find: rs.fn() };
  const userLocalityRepository = {
    delete: rs.fn(),
    find: rs.fn().mockResolvedValue([]),
    findBy: rs.fn().mockResolvedValue([]),
    insert: rs.fn(),
  };
  const manager = {
    getRepository: rs.fn().mockReturnValue(userLocalityRepository),
  };
  const dataSource = {
    getRepository: rs.fn((entity) =>
      entity === UserLocality ? userLocalityRepository : localityRepository,
    ),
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
  describe('findByUser', () => {
    it('returns the localities linked to the user', async () => {
      const { localityRepository, service, userLocalityRepository } =
        createService();
      const localities = [{ id: 1, name: 'São Paulo' }];
      userLocalityRepository.findBy.mockResolvedValue([
        { localityId: 1, userId: 'user-1' },
      ]);
      localityRepository.find.mockResolvedValue(localities);

      await expect(service.findByUser('user-1')).resolves.toEqual(localities);
      expect(userLocalityRepository.findBy).toHaveBeenCalledWith({
        userId: 'user-1',
      });
      expect(localityRepository.find).toHaveBeenCalledWith({
        order: { name: 'ASC' },
        where: { id: { ids: [1] } },
      });
    });

    it('returns an empty list when the user has no localities', async () => {
      const { localityRepository, service } = createService();

      await expect(service.findByUser('user-1')).resolves.toEqual([]);
      expect(localityRepository.find).not.toHaveBeenCalled();
    });

    it('returns an empty list when the query fails', async () => {
      const { service, userLocalityRepository } = createService();
      userLocalityRepository.findBy.mockRejectedValue(new Error('boom'));

      await expect(service.findByUser('user-1')).resolves.toEqual([]);
    });
  });

  describe('add', () => {
    it('links only the missing localities in a transaction', async () => {
      const {
        dataSource,
        localityRepository,
        manager,
        service,
        userLocalityRepository,
      } = createService();
      localityRepository.countBy.mockResolvedValue(2);
      userLocalityRepository.findBy.mockResolvedValue([
        { localityId: 1, userId: 'user-1' },
      ]);
      userLocalityRepository.find.mockResolvedValue([
        { localityId: 1, userId: 'user-1' },
        { localityId: 2, userId: 'user-1' },
      ]);

      await expect(service.add('user-1', [1, 2])).resolves.toEqual([1, 2]);
      expect(localityRepository.countBy).toHaveBeenCalledWith({
        id: { ids: [1, 2] },
      });
      expect(dataSource.transaction).toHaveBeenCalledOnce();
      expect(manager.getRepository).toHaveBeenCalledWith(UserLocality);
      expect(userLocalityRepository.insert).toHaveBeenCalledWith([
        { localityId: 2, userId: 'user-1' },
      ]);
    });

    it('skips the insert when every locality is already linked', async () => {
      const { localityRepository, service, userLocalityRepository } =
        createService();
      localityRepository.countBy.mockResolvedValue(1);
      userLocalityRepository.findBy.mockResolvedValue([
        { localityId: 1, userId: 'user-1' },
      ]);

      await service.add('user-1', [1]);
      expect(userLocalityRepository.insert).not.toHaveBeenCalled();
    });

    it('rejects nonexistent localities without changing the user mapping', async () => {
      const { dataSource, localityRepository, service } = createService();
      localityRepository.countBy.mockResolvedValue(1);

      await expect(service.add('user-1', [1, 2])).resolves.toBeNull();
      expect(dataSource.transaction).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('unlinks localities and returns the remaining IDs', async () => {
      const { service, userLocalityRepository } = createService();
      userLocalityRepository.find.mockResolvedValue([
        { localityId: 2, userId: 'user-1' },
      ]);

      await expect(service.remove('user-1', [1])).resolves.toEqual([2]);
      expect(userLocalityRepository.delete).toHaveBeenCalledWith({
        localityId: { ids: [1] },
        userId: 'user-1',
      });
    });

    it('returns null when the transaction fails', async () => {
      const { dataSource, service } = createService();
      dataSource.transaction.mockRejectedValue(new Error('boom'));

      await expect(service.remove('user-1', [1])).resolves.toBeNull();
    });
  });
});
