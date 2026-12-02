import { describe, expect, it } from '@rstest/core';

import { formatCurrency, formatDateTime, pluralize } from '~/utils/format';

describe('format utilities', () => {
  it('formats prices as Brazilian reais', () => {
    expect(formatCurrency(1234.5).replace(/\s/g, ' ')).toBe('R$ 1.234,50');
  });

  it('formats ISO timestamps as a local date and time', () => {
    expect(formatDateTime('2026-12-02T12:00:00.000Z')).toMatch(/^02\/12\/2026/);
  });

  it('picks the singular or plural noun from the count', () => {
    expect(pluralize(1, 'produto', 'produtos')).toBe('1 produto');
    expect(pluralize(0, 'produto', 'produtos')).toBe('0 produtos');
    expect(pluralize(3, 'produto', 'produtos')).toBe('3 produtos');
  });
});
