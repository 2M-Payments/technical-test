import 'reflect-metadata';
import { container } from 'tsyringe';

import { ConfigService } from '~/config/config.service';
import { DatabaseService } from '~/database/database.service';

container.registerSingleton(ConfigService);
container.registerSingleton(DatabaseService);

export { container };
