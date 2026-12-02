import { Tag } from 'antd';

type ProductStatusTagProps = {
  enabled: boolean;
};

export const ProductStatusTag = ({ enabled }: ProductStatusTagProps) => (
  <Tag color={enabled ? 'green' : 'default'}>{enabled ? 'Ativo' : 'Inativo'}</Tag>
);
