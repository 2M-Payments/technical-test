import { Empty, Table } from 'antd';

import { LOADING_SPIN_PROPS } from '~/components/feedback/Loading';

import {
  useLocalityTable,
  type UseLocalityTableOptions,
} from '~/hooks/localities/useLocalityTable';
import type { Locality } from '~/types/locality';

type LocalityTableProps = UseLocalityTableOptions & {
  localities: Locality[];
  isLoading: boolean;
};

export const LocalityTable = ({ localities, isLoading, ...options }: LocalityTableProps) => {
  const { columns } = useLocalityTable(options);

  return (
    <Table<Locality>
      rowKey="id"
      dataSource={localities}
      columns={columns}
      loading={{ spinning: isLoading, ...LOADING_SPIN_PROPS }}
      pagination={false}
      bordered
      size="medium"
      locale={{
        emptyText: (
          <Empty description="Nenhuma localidade cadastrada. Cadastre localidades como Brasil ou Inglaterra para vinculá-las à sua conta em Minha conta." />
        ),
      }}
    />
  );
};
