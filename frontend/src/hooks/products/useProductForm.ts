import { Form } from 'antd';
import { useState } from 'react';

import {
  EMPTY_PRODUCT_FORM,
  toProductFormValues,
  toProductInput,
  type ProductFormValues,
} from '~/components/products/productForm';
import type { Product, ProductInput } from '~/types/product';

type UseProductFormOptions = {
  /** The product being edited; omit to create one. */
  product?: Product;
  onSubmit: (input: ProductInput) => Promise<void>;
};

/** State of the create/edit product form. */
export const useProductForm = ({ product, onSubmit }: UseProductFormOptions) => {
  const [form] = Form.useForm<ProductFormValues>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = product !== undefined;

  const handleFinish = async (values: ProductFormValues) => {
    setIsSubmitting(true);

    try {
      await onSubmit(toProductInput(values));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isEditing,
    isSubmitting,
    initialValues: product ? toProductFormValues(product) : EMPTY_PRODUCT_FORM,
    title: isEditing ? 'Editar produto' : 'Novo produto',
    submitLabel: isEditing ? 'Salvar alterações' : 'Criar produto',
    handleFinish,
  };
};
