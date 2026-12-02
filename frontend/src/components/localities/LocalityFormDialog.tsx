import { Form, Input, Modal } from 'antd';

import {
  LOCALITY_NAME_MAX_LENGTH,
  LOCALITY_NAME_RULES,
  useLocalityForm,
} from '~/hooks/localities/useLocalityForm';
import type { Locality, LocalityInput } from '~/types/locality';

type LocalityFormDialogProps = {
  /** The locality being edited; omit to create one. */
  locality?: Locality;
  onSubmit: (input: LocalityInput) => Promise<void>;
  onClose: VoidFunction;
};

/** Create or rename a locality. Rendered only while open. */
export const LocalityFormDialog = ({ locality, onSubmit, onClose }: LocalityFormDialogProps) => {
  const { form, initialValues, isSubmitting, title, submitLabel, handleFinish } =
    useLocalityForm({ locality, onSubmit });

  return (
    <Modal
      open
      title={title}
      okText={submitLabel}
      cancelText="Cancelar"
      confirmLoading={isSubmitting}
      onOk={form.submit}
      onCancel={onClose}
      maskClosable={false}
    >
      <Form<LocalityInput>
        name="locality"
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={handleFinish}
      >
        <Form.Item label="Nome" name="name" rules={LOCALITY_NAME_RULES}>
          <Input
            placeholder="Ex.: Brasil, Inglaterra, São Paulo"
            maxLength={LOCALITY_NAME_MAX_LENGTH}
            autoFocus
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
