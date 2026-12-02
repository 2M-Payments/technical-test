import { PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';

import { ErrorState } from '~/components/feedback/ErrorState';
import { PageLayout } from '~/components/layout/PageLayout';
import { ProductBulkToolbar } from '~/components/products/ProductBulkToolbar';
import { ProductFormDialog } from '~/components/products/ProductFormDialog';
import { ProductSearch } from '~/components/products/ProductSearch';
import { ProductTable } from '~/components/products/ProductTable';
import { useProductsPage } from '~/hooks/products/useProductsPage';

export const ProductsPage = () => {
  const page = useProductsPage();
  const { actions, editingProduct } = page;

  return (
    <PageLayout
      title="Produtos"
      actions={
        <Button type="primary" icon={<PlusOutlined />} onClick={page.openCreate}>
          Novo produto
        </Button>
      }
      toolbar={
        page.selectedIds.length > 0 ? (
          <ProductBulkToolbar
            selectedCount={page.selectedIds.length}
            onClear={actions.clearSelection}
            onDelete={page.confirmDeleteSelected}
          />
        ) : (
          <ProductSearch value={page.query.search ?? ''} onSearch={actions.setSearch} />
        )
      }
    >
      {page.status === 'error' && page.error ? (
        <ErrorState message={page.error} onRetry={actions.fetch} />
      ) : (
        <ProductTable
          products={page.items}
          isLoading={page.isLoading}
          meta={page.meta}
          sortBy={page.query.sortBy}
          sortOrder={page.query.sortOrder}
          selectedIds={page.selectedIds}
          onPageChange={actions.setPage}
          onPageSizeChange={actions.setLimit}
          onSortChange={actions.setSort}
          onSelectionChange={actions.setSelectedIds}
          onEdit={page.openEdit}
          onDelete={page.confirmDelete}
        />
      )}

      {page.isCreateDialogOpen ? (
        <ProductFormDialog onSubmit={page.handleCreate} onClose={page.closeDialog} />
      ) : null}

      {page.isEditDialogOpen && editingProduct ? (
        <ProductFormDialog
          key={editingProduct.id}
          product={editingProduct}
          onSubmit={(input) => page.handleUpdate(editingProduct.id, input)}
          onClose={page.closeDialog}
        />
      ) : null}
    </PageLayout>
  );
};
