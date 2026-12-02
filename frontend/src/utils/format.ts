const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const dateTimeFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

export const formatCurrency = (value: number): string =>
  currencyFormatter.format(value);

export const formatDateTime = (value: string): string =>
  dateTimeFormatter.format(new Date(value));

/** `pluralize(2, 'produto', 'produtos')` → `"2 produtos"`. */
export const pluralize = (count: number, singular: string, plural: string): string =>
  `${count} ${count === 1 ? singular : plural}`;
