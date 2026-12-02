import { DeleteOutlined, EditOutlined, MoreOutlined } from '@ant-design/icons';
import { Button, Dropdown, Typography, type TableProps } from 'antd';

import type { Locality } from '~/types/locality';
import { formatDateTime } from '~/utils/format';

export type UseLocalityTableOptions = {
  onEdit: (locality: Locality) => void;
  onDelete: (locality: Locality) => void;
};

/** Columns of the localities table. */
export const useLocalityTable = ({ onEdit, onDelete }: UseLocalityTableOptions) => {
  const columns: TableProps<Locality>['columns'] = [
    {
      key: 'name',
      dataIndex: 'name',
      title: 'Nome',
      ellipsis: true,
    },
    {
      key: 'createdAt',
      dataIndex: 'createdAt',
      title: 'Criada em',
      width: 180,
      render: (createdAt: string) => (
        <Typography.Text type="secondary">{formatDateTime(createdAt)}</Typography.Text>
      ),
    },
    {
      key: 'actions',
      title: <span className="sr-only">Ações</span>,
      width: 64,
      align: 'right',
      render: (_, locality) => (
        <Dropdown
          trigger={['click']}
          menu={{
            items: [
              { key: 'edit', icon: <EditOutlined />, label: 'Editar' },
              { type: 'divider' },
              { key: 'delete', icon: <DeleteOutlined />, label: 'Excluir', danger: true },
            ],
            onClick: ({ key }) => {
              if (key === 'edit') onEdit(locality);
              if (key === 'delete') onDelete(locality);
            },
          }}
        >
          <Button
            type="text"
            icon={<MoreOutlined />}
            aria-label={`Ações de ${locality.name}`}
          />
        </Dropdown>
      ),
    },
  ];

  return { columns };
};
