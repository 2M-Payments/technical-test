import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import { Like } from 'typeorm';
import 'reflect-metadata';

import { DatabaseService } from '~/database/database.service';
import { Product } from '~/database/entities/product.entity';
import type {
  CreateManyProductsDto,
  CreateProductDto,
  DeleteManyProductsDto,
  PaginatedProducts,
  PaginateProductsQueryDto,
  UpdateProductDto,
} from '~/types/product';

export type {
  CreateProductDto as CreateProductInput,
  PaginatedProducts,
  UpdateProductDto as UpdateProductInput,
} from '~/types/product';

@injectable()
export class ProductService {
  constructor(private readonly database: DatabaseService) {}

  private get repository() {
    return this.database.dataSource.getRepository(Product);
  }

  async paginate(query: PaginateProductsQueryDto): Promise<PaginatedProducts> {
    const { limit, page, search, sortBy, sortOrder } = query;

    try {
      const [data, total] = await this.repository.findAndCount({
        ...(search
          ? {
              where: [
                { name: Like(`%${search}%`) },
                { description: Like(`%${search}%`) },
              ],
            }
          : {}),
        // The ID breaks ties, so pages stay stable when many rows share a value.
        order: { [sortBy]: sortOrder, id: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      });
      const result = {
        data,
        meta: {
          limit,
          page,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };

      logger.info('Paginated products', {
        count: data.length,
        page,
        search,
        sortBy,
        sortOrder,
        total,
      });

      return result;
    } catch (error) {
      logger.error('Failed to paginate products', error);

      return {
        data: [],
        meta: {
          limit,
          page,
          total: 0,
          totalPages: 0,
        },
      };
    }
  }

  async findById(id: number): Promise<Product | null> {
    try {
      return await this.repository.findOneBy({ id });
    } catch (error) {
      logger.error('Failed to find product', error);
      return null;
    }
  }

  async create(input: CreateProductDto): Promise<Product | null> {
    try {
      const product = this.repository.create(input);
      const createdProduct = await this.repository.save(product);

      logger.info('Created product', { id: createdProduct.id });

      return createdProduct;
    } catch (error) {
      logger.error('Failed to create product', error);
      return null;
    }
  }

  async createMany(input: CreateManyProductsDto): Promise<Product[] | null> {
    try {
      const products = this.repository.create(input.products);
      const createdProducts = await this.repository.save(products);

      logger.info('Created products', { count: createdProducts.length });

      return createdProducts;
    } catch (error) {
      logger.error('Failed to create products', error);
      return null;
    }
  }

  async update(id: number, input: UpdateProductDto): Promise<Product | null> {
    try {
      const product = await this.findById(id);

      if (!product) {
        return null;
      }

      Object.assign(product, input);
      const updatedProduct = await this.repository.save(product);

      logger.info('Updated product', { id: updatedProduct.id });

      return updatedProduct;
    } catch (error) {
      logger.error('Failed to update product', error);
      return null;
    }
  }

  async remove(id: number): Promise<boolean> {
    try {
      const product = await this.findById(id);

      if (!product) {
        return false;
      }

      await this.repository.remove(product);

      logger.info('Removed product', { id });

      return true;
    } catch (error) {
      logger.error('Failed to remove product', error);
      return false;
    }
  }

  async removeMany(input: DeleteManyProductsDto): Promise<number | null> {
    try {
      const result = await this.repository.delete(input.ids);
      const deleted = result.affected ?? 0;

      logger.info('Removed products', { count: deleted });

      return deleted;
    } catch (error) {
      logger.error('Failed to remove products', error);
      return null;
    }
  }
}
