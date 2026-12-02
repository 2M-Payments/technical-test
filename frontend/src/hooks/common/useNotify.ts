import { App } from 'antd';
import { useMemo } from 'react';

import { getErrorMessage } from '~/utils/errors';

/** Success and error toasts with consistent wording. */
export const useNotify = () => {
  const { message } = App.useApp();

  return useMemo(
    () => ({
      success: (content: string) => void message.success(content),
      error: (error: unknown) => void message.error(getErrorMessage(error)),
    }),
    [message],
  );
};
