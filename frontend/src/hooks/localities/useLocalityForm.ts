import { Form, type FormRule } from 'antd';
import { useState } from 'react';

import type { Locality, LocalityInput } from '~/types/locality';

export const LOCALITY_NAME_MAX_LENGTH = 150;

export const LOCALITY_NAME_RULES: FormRule[] = [
  { required: true, whitespace: true, message: 'Informe o nome.' },
  {
    max: LOCALITY_NAME_MAX_LENGTH,
    message: `Use no máximo ${LOCALITY_NAME_MAX_LENGTH} caracteres.`,
  },
];

type UseLocalityFormOptions = {
  /** The locality being edited; omit to create one. */
  locality?: Locality;
  onSubmit: (input: LocalityInput) => Promise<void>;
};

/** State of the create/rename locality form. */
export const useLocalityForm = ({ locality, onSubmit }: UseLocalityFormOptions) => {
  const [form] = Form.useForm<LocalityInput>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = locality !== undefined;

  const handleFinish = async ({ name }: LocalityInput) => {
    setIsSubmitting(true);

    try {
      await onSubmit({ name: name.trim() });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isSubmitting,
    initialValues: { name: locality?.name ?? '' },
    title: isEditing ? 'Editar localidade' : 'Nova localidade',
    submitLabel: isEditing ? 'Salvar' : 'Criar',
    handleFinish,
  };
};
