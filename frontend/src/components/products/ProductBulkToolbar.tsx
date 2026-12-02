import { DeleteOutlined } from '@ant-design/icons';
import { Button, Typography } from 'antd';

import { pluralize } from '~/utils/format';

type ProductBulkToolbarProps = {
  selectedCount: number;
  onClear: () => void;
  onDelete: () => void;
};

/** Bulk actions for the products selected on the current page. */
export const ProductBulkToolbar = ({
  selectedCount,
  onClear,
  onDelete,
}: ProductBulkToolbarProps) => (
  <div
    role="toolbar"
    aria-label="Ações em lote"
    className="flex flex-wrap items-center gap-3 rounded-lg bg-blue-50 px-4 py-2"
  >
    <Typography.Text strong className="flex-1">
      {pluralize(selectedCount, 'selecionado', 'selecionados')}
    </Typography.Text>
    <Button type="link" onClick={onClear}>
      Limpar
    </Button>
    <Button danger variant="solid" icon={<DeleteOutlined />} onClick={onDelete}>
      Excluir
    </Button>
  </div>
);
