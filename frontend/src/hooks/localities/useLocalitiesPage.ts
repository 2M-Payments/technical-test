import { useEffect, useState } from 'react';

import { useConfirm } from '~/hooks/common/useConfirm';
import { useNotify } from '~/hooks/common/useNotify';
import { useLocalities } from '~/hooks/localities/useLocalities';
import type { Locality, LocalityInput } from '~/types/locality';

export const useLocalitiesPage = () => {
  const localities = useLocalities();
  const { actions } = localities;
  const notify = useNotify();
  const confirm = useConfirm();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingLocality, setEditingLocality] = useState<Locality | null>(null);

  useEffect(() => {
    void actions.fetch();
  }, [actions]);

  const openCreate = () => setIsCreateDialogOpen(true);

  const openEdit = (locality: Locality) => {
    setEditingLocality(locality);
    setIsEditDialogOpen(true);
  };

  const closeDialog = () => {
    setIsCreateDialogOpen(false);
    setIsEditDialogOpen(false);
    setEditingLocality(null);
  };

  const run = async (task: () => Promise<string>) => {
    try {
      notify.success(await task());
      closeDialog();
    } catch (error) {
      notify.error(error);
    }
  };

  const handleCreate = (input: LocalityInput) =>
    run(async () => {
      const locality = await actions.create(input);
      return `Localidade "${locality.name}" criada.`;
    });

  const handleUpdate = (id: number, input: LocalityInput) =>
    run(async () => {
      const locality = await actions.update(id, input);
      return `Localidade "${locality.name}" atualizada.`;
    });

  const confirmDelete = (locality: Locality) =>
    confirm({
      title: `Excluir "${locality.name}"?`,
      content: 'A localidade também deixa de estar vinculada aos usuários.',
      onConfirm: () =>
        run(async () => {
          await actions.remove(locality.id);
          return `Localidade "${locality.name}" excluída.`;
        }),
    });

  return {
    ...localities,
    isLoading: localities.status === 'loading' || localities.status === 'idle',
    isCreateDialogOpen,
    isEditDialogOpen,
    editingLocality,
    openCreate,
    openEdit,
    closeDialog,
    handleCreate,
    handleUpdate,
    confirmDelete,
  };
};
