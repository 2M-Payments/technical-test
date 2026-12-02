import type { FormRule } from 'antd';

import type { Product, ProductInput } from '~/types/product';

/** Limits mirrored from the API's product validator. */
export const PRODUCT_LIMITS = {
  nameMaxLength: 150,
  minPrice: 0.01,
  maxPrice: 99_999_999.99,
  bulkMaxItems: 100,
} as const;

export type ProductFormValues = {
  name: string;
  description?: string;
  price: number | null;
  enabled: boolean;
};

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: '',
  description: '',
  price: null,
  enabled: true,
};

/** Validation rules shared by the single and bulk product forms. */
export const PRODUCT_FORM_RULES = {
  name: [
    { required: true, whitespace: true, message: 'Informe o nome.' },
    {
      max: PRODUCT_LIMITS.nameMaxLength,
      message: `Use no máximo ${PRODUCT_LIMITS.nameMaxLength} caracteres.`,
    },
  ],
  price: [
    { required: true, message: 'Informe o preço.' },
    {
      type: 'number',
      min: PRODUCT_LIMITS.minPrice,
      message: 'O preço deve ser maior que zero.',
    },
    {
      type: 'number',
      max: PRODUCT_LIMITS.maxPrice,
      message: 'Preço acima do limite permitido.',
    },
  ],
} satisfies Record<string, FormRule[]>;

export const toProductFormValues = (product: Product): ProductFormValues => ({
  name: product.name,
  description: product.description ?? '',
  price: product.price,
  enabled: product.enabled,
});

/** Converts validated form values into the API payload. */
export const toProductInput = (values: ProductFormValues): ProductInput => {
  const description = values.description?.trim();

  return {
    name: values.name.trim(),
    price: values.price ?? 0,
    enabled: values.enabled,
    ...(description ? { description } : {}),
  };
};
