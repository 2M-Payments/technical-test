import { App } from 'antd';
import { useCallback } from 'react';

export type ConfirmOptions = {
  title: string;
  content: string;
  okText?: string;
  /** Runs on confirm; the dialog shows a spinner until it settles. */
  onConfirm: () => Promise<void>;
};

/** Opens a destructive confirmation dialog. */
export const useConfirm = () => {
  const { modal } = App.useApp();

  return useCallback(
    ({ title, content, okText = 'Excluir', onConfirm }: ConfirmOptions) => {
      modal.confirm({
        title,
        content,
        okText,
        cancelText: 'Cancelar',
        okButtonProps: { danger: true },
        onOk: onConfirm,
      });
    },
    [modal],
  );
};
