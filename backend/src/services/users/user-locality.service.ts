import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import { In } from 'typeorm';
import 'reflect-metadata';

import { DatabaseService } from '~/database/database.service';
import { Locality } from '~/database/entities/locality.entity';
import { UserLocality } from '~/database/entities/user-locality.entity';

@injectable()
export class UserLocalityService {
  constructor(private readonly database: DatabaseService) {}

  async replace(
    userId: string,
    localityIds: number[],
  ): Promise<number[] | null> {
    try {
      if (localityIds.length > 0) {
        const localityCount = await this.database.dataSource
          .getRepository(Locality)
          .countBy({ id: In(localityIds) });

        if (localityCount !== localityIds.length) {
          return null;
        }
      }

      await this.database.dataSource.transaction(async (manager) => {
        const repository = manager.getRepository(UserLocality);

        await repository.delete({ userId });

        if (localityIds.length > 0) {
          await repository.insert(
            localityIds.map((localityId) => ({ localityId, userId })),
          );
        }
      });

      logger.info('Updated user localities', {
        count: localityIds.length,
        userId,
      });

      return localityIds;
    } catch (error) {
      logger.error('Failed to update user localities', error);
      return null;
    }
  }
}
