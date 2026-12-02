import type { ref } from 'valtio';

/**
 * A value wrapped with valtio's `ref()`: kept out of the proxy and handed to
 * snapshots as-is, so components receive plain mutable arrays.
 */
export type Ref<T extends object> = ReturnType<typeof ref<T>>;
