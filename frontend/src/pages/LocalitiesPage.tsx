import { PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';

import { ErrorState } from '~/components/feedback/ErrorState';
import { PageLayout } from '~/components/layout/PageLayout';
import { LocalityFormDialog } from '~/components/localities/LocalityFormDialog';
import { LocalityTable } from '~/components/localities/LocalityTable';
import { useLocalitiesPage } from '~/hooks/localities/useLocalitiesPage';

export const LocalitiesPage = () => {
  const page = useLocalitiesPage();
  const { editingLocality } = page;

  return (
    <PageLayout
      title="Localidades"
      actions={
        <Button type="primary" icon={<PlusOutlined />} onClick={page.openCreate}>
          Nova localidade
        </Button>
      }
    >
      {page.status === 'error' && page.error ? (
        <ErrorState message={page.error} onRetry={page.actions.fetch} />
      ) : (
        <LocalityTable
          localities={page.items}
          isLoading={page.isLoading}
          onEdit={page.openEdit}
          onDelete={page.confirmDelete}
        />
      )}

      {page.isCreateDialogOpen ? (
        <LocalityFormDialog onSubmit={page.handleCreate} onClose={page.closeDialog} />
      ) : null}

      {page.isEditDialogOpen && editingLocality ? (
        <LocalityFormDialog
          key={editingLocality.id}
          locality={editingLocality}
          onSubmit={(input) => page.handleUpdate(editingLocality.id, input)}
          onClose={page.closeDialog}
        />
      ) : null}
    </PageLayout>
  );
};
