import { logger } from '@rsbuild/core';
import { DataSource } from 'typeorm';
import { singleton } from 'tsyringe';

import { ConfigService } from '~/config/config.service';
import { Locality } from '~/database/entities/locality.entity';
import { Product } from '~/database/entities/product.entity';
import { UserLocality } from '~/database/entities/user-locality.entity';
import { migrations } from '~/database/migrations';

@singleton()
export class DatabaseService {
  readonly dataSource: DataSource;

  constructor(config: ConfigService) {
    this.dataSource = new DataSource({
      type: 'mysql',
      host: config.get('DB_HOST'),
      port: config.get('DB_PORT'),
      username: config.get('DB_USERNAME'),
      password: config.get('DB_PASSWORD'),
      database: config.get('DB_DATABASE'),
      entities: [Product, Locality, UserLocality],
      migrations,
      migrationsTableName: 'typeorm_migrations',
      synchronize: false,
      logging: false,
    });
  }

  get isConnected(): boolean {
    return this.dataSource.isInitialized;
  }

  async connect(): Promise<boolean> {
    if (this.isConnected) {
      return true;
    }

    try {
      await this.dataSource.initialize();

      logger.success('Database connection established');
      return true;
    } catch (error: unknown) {
      logger.error('Database connection unavailable', error);
      return false;
    }
  }

  async disconnect(): Promise<void> {
    if (this.isConnected) {
      await this.dataSource.destroy();
    }
  }
}
