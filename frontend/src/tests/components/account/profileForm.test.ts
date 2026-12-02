import { describe, expect, it } from '@rstest/core';

import { toProfileChanges, toProfileFormValues } from '~/components/account/profileForm';
import type { User } from '~/types/auth';

const user: User = {
  id: 'user-1',
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  emailVerified: false,
  image: null,
  createdAt: '2026-12-02T12:00:00.000Z',
  updatedAt: '2026-12-02T12:00:00.000Z',
};

const saved = toProfileFormValues(user, [1, 2]);

describe('profileForm', () => {
  it('fills the form from the user and their localities', () => {
    expect(saved).toEqual({ name: 'Ada Lovelace', localityIds: [1, 2] });
    expect(toProfileFormValues(null, [])).toEqual({ name: '', localityIds: [] });
  });

  it('ignores whitespace and locality order', () => {
    expect(toProfileChanges({ name: ' Ada Lovelace ', localityIds: [2, 1] }, saved)).toEqual({});
  });

  it('returns only the changed fields', () => {
    expect(toProfileChanges({ name: ' Ada King ', localityIds: [1, 2] }, saved)).toEqual({
      name: 'Ada King',
    });
    expect(toProfileChanges({ name: 'Ada Lovelace', localityIds: [] }, saved)).toEqual({
      localityIds: [],
    });
  });
});
