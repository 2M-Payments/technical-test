import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';
import { act, renderHook } from '@testing-library/react';

import { useDebouncedValue } from '~/hooks/common/useDebouncedValue';

describe('useDebouncedValue', () => {
  beforeEach(() => {
    rs.useFakeTimers();
  });

  afterEach(() => {
    rs.useRealTimers();
  });

  it('only publishes the value after it stops changing', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebouncedValue(value, 300),
      { initialProps: { value: 'a' } },
    );

    rerender({ value: 'ab' });
    act(() => rs.advanceTimersByTime(200));
    rerender({ value: 'abc' });
    act(() => rs.advanceTimersByTime(200));
    expect(result.current).toBe('a');

    act(() => rs.advanceTimersByTime(100));
    expect(result.current).toBe('abc');
  });
});
