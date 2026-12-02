import { beforeEach, describe, expect, it, rs } from '@rstest/core';
import { act, renderHook, waitFor } from '@testing-library/react';

const mocks = rs.hoisted(() => ({
  actions: {
    fetch: rs.fn(),
    create: rs.fn(),
    update: rs.fn(),
    remove: rs.fn(),
    removeSelected: rs.fn(),
  },
  notify: { success: rs.fn(), error: rs.fn() },
  confirm: rs.fn(),
}));

rs.mock('~/hooks/products/useProducts', () => ({
  useProducts: () => ({
    items: [],
    meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
    query: { page: 1, limit: 10, sortBy: 'createdAt', sortOrder: 'DESC' },
    selectedIds: [1, 2],
    status: 'success',
    error: null,
    actions: mocks.actions,
  }),
}));
rs.mock('~/hooks/common/useNotify', () => ({ useNotify: () => mocks.notify }));
rs.mock('~/hooks/common/useConfirm', () => ({ useConfirm: () => mocks.confirm }));

import { useProductsPage } from '~/hooks/products/useProductsPage';
import type { Product } from '~/types/product';

const product: Product = {
  id: 1,
  name: 'Mouse',
  description: null,
  price: 10,
  enabled: true,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

describe('useProductsPage', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  it('loads the products on mount', async () => {
    renderHook(() => useProductsPage());

    await waitFor(() => expect(mocks.actions.fetch).toHaveBeenCalledOnce());
  });

  it('creates a product, reports it and closes the dialog', async () => {
    mocks.actions.create.mockResolvedValue(product);
    const { result } = renderHook(() => useProductsPage());

    act(() => result.current.openCreate());
    expect(result.current.isCreateDialogOpen).toBe(true);
    expect(result.current.isEditDialogOpen).toBe(false);

    await act(() => result.current.handleCreate({ name: 'Mouse', price: 10 }));

    expect(mocks.notify.success).toHaveBeenCalledWith('Produto "Mouse" criado.');
    expect(result.current.isCreateDialogOpen).toBe(false);
  });

  it('keeps the dialog open and reports the error when saving fails', async () => {
    const error = new Error('boom');
    mocks.actions.update.mockRejectedValue(error);
    const { result } = renderHook(() => useProductsPage());

    act(() => result.current.openEdit(product));
    await act(() => result.current.handleUpdate(1, { name: 'Mouse', price: 20 }));

    expect(mocks.notify.error).toHaveBeenCalledWith(error);
    expect(result.current.isEditDialogOpen).toBe(true);
    expect(result.current.editingProduct).toEqual(product);
  });

  it('clears the product being edited when the dialog closes', () => {
    const { result } = renderHook(() => useProductsPage());

    act(() => result.current.openEdit(product));
    act(() => result.current.closeDialog());

    expect(result.current.isEditDialogOpen).toBe(false);
    expect(result.current.editingProduct).toBeNull();
  });

  it('asks before deleting one product or the selection', async () => {
    mocks.actions.removeSelected.mockResolvedValue(2);
    const { result } = renderHook(() => useProductsPage());

    act(() => result.current.confirmDelete(product));
    expect(mocks.confirm).toHaveBeenLastCalledWith(
      expect.objectContaining({ title: 'Excluir "Mouse"?' }),
    );
    expect(mocks.actions.remove).not.toHaveBeenCalled();

    await act(() => mocks.confirm.mock.lastCall?.[0].onConfirm());
    expect(mocks.actions.remove).toHaveBeenCalledWith(1);

    act(() => result.current.confirmDeleteSelected());
    expect(mocks.confirm).toHaveBeenLastCalledWith(
      expect.objectContaining({ title: 'Excluir 2 produtos?' }),
    );
    await act(() => mocks.confirm.mock.lastCall?.[0].onConfirm());
    expect(mocks.notify.success).toHaveBeenLastCalledWith('2 produtos excluídos.');
  });
});
