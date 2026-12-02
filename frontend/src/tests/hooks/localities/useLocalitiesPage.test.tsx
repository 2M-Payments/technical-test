import { beforeEach, describe, expect, it, rs } from '@rstest/core';
import { act, renderHook } from '@testing-library/react';

import type { Locality } from '~/types/locality';

const makeLocality = (id: number, name: string): Locality => ({
  id,
  name,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
});

const mocks = rs.hoisted(() => ({
  actions: {
    fetch: rs.fn(),
    create: rs.fn(),
    update: rs.fn(),
    remove: rs.fn(),
  },
  notify: { success: rs.fn(), error: rs.fn() },
  confirm: rs.fn(),
}));

rs.mock('~/hooks/localities/useLocalities', () => ({
  useLocalities: () => ({
    items: [makeLocality(1, 'Brasil'), makeLocality(2, 'Inglaterra')],
    status: 'success',
    error: null,
    actions: mocks.actions,
  }),
}));
rs.mock('~/hooks/common/useNotify', () => ({ useNotify: () => mocks.notify }));
rs.mock('~/hooks/common/useConfirm', () => ({ useConfirm: () => mocks.confirm }));

import { useLocalitiesPage } from '~/hooks/localities/useLocalitiesPage';

describe('useLocalitiesPage', () => {
  beforeEach(() => {
    rs.resetAllMocks();
  });

  it('opens one dialog at a time and closes both', () => {
    const { result } = renderHook(() => useLocalitiesPage());
    const brasil = makeLocality(1, 'Brasil');

    act(() => result.current.openCreate());
    expect(result.current.isCreateDialogOpen).toBe(true);
    expect(result.current.isEditDialogOpen).toBe(false);

    act(() => result.current.closeDialog());
    act(() => result.current.openEdit(brasil));
    expect(result.current.isCreateDialogOpen).toBe(false);
    expect(result.current.isEditDialogOpen).toBe(true);
    expect(result.current.editingLocality).toEqual(brasil);

    act(() => result.current.closeDialog());
    expect(result.current.isEditDialogOpen).toBe(false);
    expect(result.current.editingLocality).toBeNull();
  });

  it('creates, renames and deletes after confirmation', async () => {
    mocks.actions.create.mockResolvedValue(makeLocality(3, 'Japão'));
    mocks.actions.update.mockResolvedValue(makeLocality(3, 'Japan'));
    const { result } = renderHook(() => useLocalitiesPage());

    await act(() => result.current.handleCreate({ name: 'Japão' }));
    expect(mocks.notify.success).toHaveBeenLastCalledWith('Localidade "Japão" criada.');

    await act(() => result.current.handleUpdate(3, { name: 'Japan' }));
    expect(mocks.notify.success).toHaveBeenLastCalledWith('Localidade "Japan" atualizada.');

    act(() => result.current.confirmDelete(makeLocality(3, 'Japan')));
    expect(mocks.actions.remove).not.toHaveBeenCalled();
    await act(() => mocks.confirm.mock.lastCall?.[0].onConfirm());
    expect(mocks.actions.remove).toHaveBeenCalledWith(3);
  });
});
