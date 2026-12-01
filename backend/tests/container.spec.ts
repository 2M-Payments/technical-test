import 'reflect-metadata';
import { describe, expect, it, rs } from '@rstest/core';

const registeredTokens = rs.hoisted(() => [] as Array<{ name: string }>);

rs.mock('tsyringe', () => ({
  container: {
    registerSingleton: (token: { name: string }): void => {
      registeredTokens.push(token);
    },
  },
  injectable: (): (() => undefined) => () => undefined,
}));

rs.mock('typeorm', () => {
  const entityDecorator = (): (() => undefined) => () => undefined;

  return {
    Column: entityDecorator,
    CreateDateColumn: entityDecorator,
    DataSource: class {
      isInitialized = false;

      constructor(readonly options: unknown) {}
    },
    Entity: entityDecorator,
    Index: entityDecorator,
    PrimaryGeneratedColumn: entityDecorator,
    Table: class {},
    UpdateDateColumn: entityDecorator,
  };
});

describe('container', () => {
  it('registers configuration and database services', async () => {
    await import('~/container');

    expect(registeredTokens.map(({ name }) => name).sort()).toEqual([
      'ConfigService',
      'DatabaseService',
    ]);
  });
});
