import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import 'reflect-metadata';

import { DatabaseService } from '~/database/database.service';
import { Locality } from '~/database/entities/locality.entity';
import type {
  CreateLocalityDto,
  Localities,
  UpdateLocalityDto,
} from '~/types/locality';

@injectable()
export class LocalityService {
  constructor(private readonly database: DatabaseService) {}

  private get repository() {
    return this.database.dataSource.getRepository(Locality);
  }

  async findAll(): Promise<Localities> {
    try {
      return await this.repository.find({ order: { name: 'ASC' } });
    } catch (error) {
      logger.error('Failed to list localities', error);
      return [];
    }
  }

  async findById(id: number): Promise<Locality | null> {
    try {
      return await this.repository.findOneBy({ id });
    } catch (error) {
      logger.error('Failed to find locality', error);
      return null;
    }
  }

  async create(input: CreateLocalityDto): Promise<Locality | null> {
    try {
      const locality = this.repository.create(input);
      return await this.repository.save(locality);
    } catch (error) {
      logger.error('Failed to create locality', error);
      return null;
    }
  }

  async update(id: number, input: UpdateLocalityDto): Promise<Locality | null> {
    try {
      const locality = await this.findById(id);

      if (!locality) {
        return null;
      }

      Object.assign(locality, input);
      return await this.repository.save(locality);
    } catch (error) {
      logger.error('Failed to update locality', error);
      return null;
    }
  }

  async remove(id: number): Promise<boolean> {
    try {
      const locality = await this.findById(id);

      if (!locality) {
        return false;
      }

      await this.repository.remove(locality);
      return true;
    } catch (error) {
      logger.error('Failed to remove locality', error);
      return false;
    }
  }
}
