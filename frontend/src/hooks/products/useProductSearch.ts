import { useEffect, useState } from 'react';

import { useDebouncedValue } from '~/hooks/common/useDebouncedValue';

export const SEARCH_DEBOUNCE_MS = 400;

/** Local search text that reaches `onSearch` only once the user stops typing. */
export const useProductSearch = (value: string, onSearch: (search: string) => void) => {
  const [text, setText] = useState(value);
  const debounced = useDebouncedValue(text.trim(), SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    if (debounced !== value) onSearch(debounced);
  }, [debounced, value, onSearch]);

  return { text, setText };
};
