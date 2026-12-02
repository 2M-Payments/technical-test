import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const decorators = rs.hoisted(() => ({
  Entity: rs.fn(() => (): undefined => undefined),
  PrimaryColumn: rs.fn(() => (): undefined => undefined),
}));

rs.mock('typeorm', () => decorators);

await import('~/database/entities/user-locality.entity');

describe('UserLocality entity', () => {
  it('uses a composite user and locality primary key', () => {
    expect(decorators.Entity).toHaveBeenCalledWith({ name: 'user_localities' });
    expect(decorators.PrimaryColumn).toHaveBeenCalledWith({
      name: 'user_id',
      type: 'varchar',
      length: 36,
    });
    expect(decorators.PrimaryColumn).toHaveBeenCalledWith({
      name: 'locality_id',
      type: 'int',
    });
  });
});
