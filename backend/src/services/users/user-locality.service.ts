import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import { type EntityManager, In } from 'typeorm';
import 'reflect-metadata';

import { DatabaseService } from '~/database/database.service';
import { Locality } from '~/database/entities/locality.entity';
import { UserLocality } from '~/database/entities/user-locality.entity';

@injectable()
export class UserLocalityService {
  constructor(private readonly database: DatabaseService) {}

  async findByUser(userId: string): Promise<Locality[]> {
    try {
      const userLocalities = await this.database.dataSource
        .getRepository(UserLocality)
        .findBy({ userId });

      if (userLocalities.length === 0) {
        return [];
      }

      return await this.database.dataSource.getRepository(Locality).find({
        order: { name: 'ASC' },
        where: { id: In(userLocalities.map(({ localityId }) => localityId)) },
      });
    } catch (error) {
      logger.error('Failed to list user localities', error);
      return [];
    }
  }

  /**
   * Links localities to the user, ignoring the ones already linked.
   *
   * @returns The user's locality IDs after the change, or `null` when a
   * locality does not exist or the operation fails.
   */
  async add(userId: string, localityIds: number[]): Promise<number[] | null> {
    try {
      const localityCount = await this.database.dataSource
        .getRepository(Locality)
        .countBy({ id: In(localityIds) });

      if (localityCount !== localityIds.length) {
        return null;
      }

      const result = await this.database.dataSource.transaction(
        async (manager) => {
          const repository = manager.getRepository(UserLocality);
          const existing = await repository.findBy({
            localityId: In(localityIds),
            userId,
          });
          const existingIds = new Set(
            existing.map(({ localityId }) => localityId),
          );
          const missing = localityIds.filter((id) => !existingIds.has(id));

          if (missing.length > 0) {
            await repository.insert(
              missing.map((localityId) => ({ localityId, userId })),
            );
          }

          return this.findIds(manager, userId);
        },
      );

      logger.info('Added user localities', {
        count: localityIds.length,
        userId,
      });

      return result;
    } catch (error) {
      logger.error('Failed to add user localities', error);
      return null;
    }
  }

  /**
   * Unlinks localities from the user. IDs that are not linked are ignored.
   *
   * @returns The user's locality IDs after the change, or `null` when the
   * operation fails.
   */
  async remove(
    userId: string,
    localityIds: number[],
  ): Promise<number[] | null> {
    try {
      const result = await this.database.dataSource.transaction(
        async (manager) => {
          await manager
            .getRepository(UserLocality)
            .delete({ localityId: In(localityIds), userId });

          return this.findIds(manager, userId);
        },
      );

      logger.info('Removed user localities', {
        count: localityIds.length,
        userId,
      });

      return result;
    } catch (error) {
      logger.error('Failed to remove user localities', error);
      return null;
    }
  }

  private async findIds(
    manager: EntityManager,
    userId: string,
  ): Promise<number[]> {
    const current = await manager.getRepository(UserLocality).find({
      order: { localityId: 'ASC' },
      where: { userId },
    });

    return current.map(({ localityId }) => localityId);
  }
}
