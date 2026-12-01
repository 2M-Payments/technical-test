import { logger } from '@rsbuild/core';
import { DataSource } from 'typeorm';
import { injectable } from 'tsyringe';

import { ConfigService } from '~/config/config.service';
import { Product } from '~/database/entities/product.entity';
import { migrations } from '~/database/migrations';

@injectable()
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
      entities: [Product],
      migrations,
      migrationsTableName: 'typeorm_migrations',
      synchronize: false,
      logging: false,
    });
  }

  get isConnected(): boolean {
    return this.dataSource.isInitialized;
  }

  connect = async (): Promise<boolean> => {
    if (this.isConnected) {
      return true;
    }

    try {
      await this.dataSource.initialize();
      logger.success('database connection established');
      return true;
    } catch (error: unknown) {
      logger.error('database connection unavailable', error);
      return false;
    }
  };

  disconnect = async (): Promise<void> => {
    if (this.isConnected) {
      await this.dataSource.destroy();
    }
  };
}
