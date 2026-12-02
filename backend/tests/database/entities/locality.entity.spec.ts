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

await import('~/database/entities/locality.entity');

describe('Locality entity', () => {
  it('declares the localities table, name, and timestamps', () => {
    expect(decorators.Entity).toHaveBeenCalledWith({ name: 'localities' });
    expect(decorators.PrimaryGeneratedColumn).toHaveBeenCalledWith();
    expect(decorators.Column).toHaveBeenCalledWith({
      type: 'varchar',
      length: 150,
    });
    expect(decorators.CreateDateColumn).toHaveBeenCalledWith({
      name: 'created_at',
      type: 'datetime',
    });
    expect(decorators.UpdateDateColumn).toHaveBeenCalledWith({
      name: 'updated_at',
      type: 'datetime',
    });
  });
});
