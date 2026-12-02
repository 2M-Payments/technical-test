/** Error payload returned by the API. */
export type ApiErrorResponse = {
  message: string;
  status?: number;
  issues?: Record<string, unknown>[];
};

/** Sort direction accepted by paginated endpoints. */
export type SortOrder = 'ASC' | 'DESC';

/** Lifecycle of a remote collection kept in a store. */
export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';
