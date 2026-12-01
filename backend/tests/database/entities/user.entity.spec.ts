import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const decorators = rs.hoisted(() => ({
  Column: rs.fn(() => (): undefined => undefined),
  CreateDateColumn: rs.fn(() => (): undefined => undefined),
  Entity: rs.fn(() => (): undefined => undefined),
  Index: rs.fn(() => (): undefined => undefined),
  PrimaryGeneratedColumn: rs.fn(() => (): undefined => undefined),
  UpdateDateColumn: rs.fn(() => (): undefined => undefined),
}));

rs.mock('typeorm', () => decorators);

await import('~/database/entities/user.entity');

describe('User entity', () => {
  it('declares the users table columns, timestamps, and unique e-mail index', () => {
    expect(decorators.Entity).toHaveBeenCalledWith({ name: 'users' });
    expect(decorators.PrimaryGeneratedColumn).toHaveBeenCalledWith();
    expect(decorators.Column).toHaveBeenCalledWith({
      type: 'varchar',
      length: 100,
    });
    expect(decorators.Column).toHaveBeenCalledWith({
      type: 'varchar',
      length: 255,
    });
    expect(decorators.Index).toHaveBeenCalledWith({ unique: true });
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
