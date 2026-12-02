import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import 'reflect-metadata';

import { DatabaseService } from '~/database/database.service';
import { Product } from '~/database/entities/product.entity';

export type CreateProductInput = {
  name: string;
  price: number;
} & Partial<{
  description: string;
  enabled: boolean;
}>;

export type UpdateProductInput = Partial<CreateProductInput>;

@injectable()
export class ProductService {
  constructor(private readonly database: DatabaseService) {}

  private get repository() {
    return this.database.dataSource.getRepository(Product);
  }

  async findAll(): Promise<Product[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  async findById(id: number): Promise<Product | null> {
    try {
      logger.info('finding product by id', { id });
      const product = await this.repository.findOneBy({ id });

      return product;
    } catch (error) {
      logger.error('finding product by id', error);
      return null;
    }
  }

  async create(input: CreateProductInput): Promise<Product | null> {
    try {
      logger.info('creating product', { input });
      const product = this.repository.create(input);

      return this.repository.save(product);
    } catch (error) {
      logger.error('creating product', error);
      return null;
    }
  }

  async update(id: number, input: UpdateProductInput): Promise<Product | null> {
    const product = await this.findById(id);

    if (product) {
      Object.assign(product, input);

      return this.repository.save(product);
    }

    return null;
  }

  async remove(id: number): Promise<boolean> {
    const product = await this.findById(id);

    if (product) {
      await this.repository.remove(product);

      return true;
    }

    return false;
  }
}
