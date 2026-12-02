import { Form, Input, InputNumber, Switch } from 'antd';

import { PRODUCT_FORM_RULES, PRODUCT_LIMITS } from '~/components/products/productForm';

/** The editable fields of a product, shared by the create and edit forms. */
export const ProductFormFields = () => (
  <>
    <Form.Item label="Nome" name="name" rules={PRODUCT_FORM_RULES.name}>
      <Input maxLength={PRODUCT_LIMITS.nameMaxLength} autoFocus />
    </Form.Item>
    <Form.Item label="Preço" name="price" rules={PRODUCT_FORM_RULES.price}>
      <InputNumber
        className="w-full"
        prefix="R$"
        min={0}
        max={PRODUCT_LIMITS.maxPrice}
        precision={2}
        step={0.01}
        decimalSeparator=","
      />
    </Form.Item>
    <Form.Item label="Descrição" name="description">
      <Input.TextArea rows={3} />
    </Form.Item>
    <Form.Item
      label="Produto ativo"
      name="enabled"
      valuePropName="checked"
    >
      <Switch />
    </Form.Item>
  </>
);
