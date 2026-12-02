import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const decorators = rs.hoisted(() => ({
  Column: rs.fn(() => (): undefined => undefined),
  CreateDateColumn: rs.fn(() => (): undefined => undefined),
  Entity: rs.fn(() => (): undefined => undefined),
  PrimaryGeneratedColumn: rs.fn(() => (): undefined => undefined),
  UpdateDateColumn: rs.fn(() => (): undefined => undefined),
}));

rs.mock('typeorm', () => decorators);

const { decimalTransformer } =
  await import('~/database/entities/product.entity');

describe('Product entity', () => {
  it('declares product columns and timestamps', () => {
    expect(decorators.Entity).toHaveBeenCalledWith({ name: 'products' });
    expect(decorators.PrimaryGeneratedColumn).toHaveBeenCalledWith();
    expect(decorators.Column).toHaveBeenCalledWith({
      type: 'varchar',
      length: 150,
    });
    expect(decorators.Column).toHaveBeenCalledWith({
      type: 'decimal',
      precision: 10,
      scale: 2,
      unsigned: true,
      transformer: decimalTransformer,
    });
    expect(decorators.Column).toHaveBeenCalledWith({
      type: 'boolean',
      default: true,
    });
  });

  it('reads decimal prices as numbers', () => {
    expect(decimalTransformer.from('12.50')).toBe(12.5);
    expect(decimalTransformer.from(null)).toBeNull();
    expect(decimalTransformer.to(12.5)).toBe(12.5);
  });
});
