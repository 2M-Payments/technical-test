import { Form, Modal } from 'antd';

import { ProductFormFields } from '~/components/products/ProductFormFields';
import type { ProductFormValues } from '~/components/products/productForm';
import { useProductForm } from '~/hooks/products/useProductForm';
import type { Product, ProductInput } from '~/types/product';

type ProductFormDialogProps = {
  /** The product being edited; omit to create one. */
  product?: Product;
  onSubmit: (input: ProductInput) => Promise<void>;
  onClose: () => void;
};

/** Create or edit a single product. Rendered only while open. */
export const ProductFormDialog = ({ product, onSubmit, onClose }: ProductFormDialogProps) => {
  const { form, initialValues, isSubmitting, title, submitLabel, handleFinish } =
    useProductForm({ product, onSubmit });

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
      <Form<ProductFormValues>
        name="product"
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={handleFinish}
      >
        <ProductFormFields />
      </Form>
    </Modal>
  );
};
