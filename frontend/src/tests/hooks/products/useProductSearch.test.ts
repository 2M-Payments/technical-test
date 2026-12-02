import { afterEach, beforeEach, describe, expect, it, rs } from '@rstest/core';
import { act, renderHook } from '@testing-library/react';

import { SEARCH_DEBOUNCE_MS, useProductSearch } from '~/hooks/products/useProductSearch';

describe('useProductSearch', () => {
  beforeEach(() => {
    rs.useFakeTimers();
  });

  afterEach(() => {
    rs.useRealTimers();
  });

  it('searches with the trimmed text once typing stops', () => {
    const onSearch = rs.fn();
    const { result } = renderHook(() => useProductSearch('', onSearch));

    act(() => result.current.setText('  mou'));
    act(() => result.current.setText('  mouse '));
    act(() => rs.advanceTimersByTime(SEARCH_DEBOUNCE_MS));

    expect(onSearch).toHaveBeenCalledOnce();
    expect(onSearch).toHaveBeenCalledWith('mouse');
  });

  it('does not search again for the current value', () => {
    const onSearch = rs.fn();
    renderHook(() => useProductSearch('mouse', onSearch));

    act(() => rs.advanceTimersByTime(SEARCH_DEBOUNCE_MS));

    expect(onSearch).not.toHaveBeenCalled();
  });
});
