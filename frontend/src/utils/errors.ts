import axios from 'axios';

import type { ApiErrorResponse } from '~/types/api';

const FALLBACK_MESSAGE = 'Algo deu errado. Tente novamente.';

/** Extracts a human-readable message from an API or runtime error. */
export const getErrorMessage = (
  error: unknown,
  fallback = FALLBACK_MESSAGE,
): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) {
      return 'Não foi possível conectar à API.';
    }

    return error.response.data?.message || fallback;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};
