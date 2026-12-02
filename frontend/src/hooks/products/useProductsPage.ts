import { useEffect, useState } from 'react';

import { useConfirm } from '~/hooks/common/useConfirm';
import { useNotify } from '~/hooks/common/useNotify';
import { useProducts } from '~/hooks/products/useProducts';
import type { Product, ProductInput } from '~/types/product';
import { pluralize } from '~/utils/format';

/** Everything the products page does: loading, dialogs and CRUD feedback. */
export const useProductsPage = () => {
  const products = useProducts();
  const { actions } = products;
  const notify = useNotify();
  const confirm = useConfirm();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    void actions.fetch();
  }, [actions]);

  const openCreate = () => setIsCreateDialogOpen(true);

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setIsEditDialogOpen(true);
  };

  const closeDialog = () => {
    setIsCreateDialogOpen(false);
    setIsEditDialogOpen(false);
    setEditingProduct(null);
  };

  /** Runs a mutation, reports the result and closes the dialog on success. */
  const run = async (task: () => Promise<string>) => {
    try {
      notify.success(await task());
      closeDialog();
    } catch (error) {
      notify.error(error);
    }
  };

  const handleCreate = (input: ProductInput) =>
    run(async () => {
      const product = await actions.create(input);
      return `Produto "${product.name}" criado.`;
    });

  const handleUpdate = (id: number, input: ProductInput) =>
    run(async () => {
      const product = await actions.update(id, input);
      return `Produto "${product.name}" atualizado.`;
    });

  const confirmDelete = (product: Product) =>
    confirm({
      title: `Excluir "${product.name}"?`,
      content: 'Esta ação não pode ser desfeita.',
      onConfirm: () =>
        run(async () => {
          await actions.remove(product.id);
          return `Produto "${product.name}" excluído.`;
        }),
    });

  const confirmDeleteSelected = () =>
    confirm({
      title: `Excluir ${pluralize(products.selectedIds.length, 'produto', 'produtos')}?`,
      content: 'Os produtos selecionados serão excluídos. Esta ação não pode ser desfeita.',
      onConfirm: () =>
        run(async () => {
          const deleted = await actions.removeSelected();
          return `${pluralize(deleted, 'produto excluído', 'produtos excluídos')}.`;
        }),
    });

  return {
    ...products,
    isLoading: products.status === 'loading',
    isCreateDialogOpen,
    isEditDialogOpen,
    editingProduct,
    openCreate,
    openEdit,
    closeDialog,
    handleCreate,
    handleUpdate,
    confirmDelete,
    confirmDeleteSelected,
  };
};
