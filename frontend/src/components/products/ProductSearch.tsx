import { Input } from "antd";

import { useProductSearch } from "~/hooks/products/useProductSearch";

type ProductSearchProps = {
  value: string;
  onSearch: (search: string) => void;
};

export const ProductSearch = ({ value, onSearch }: ProductSearchProps) => {
  const { text, setText } = useProductSearch(value, onSearch);

  return (
    <Input.Search
      aria-label="Buscar produtos"
      placeholder="Buscar por nome ou descrição"
      allowClear
      value={text}
      className="max-w-md"
      onChange={(event) => setText(event.target.value)}
      onSearch={setText}
    />
  );
};
