import type { FormRule } from 'antd';

import type { User } from '~/types/auth';

export const PROFILE_NAME_MAX_LENGTH = 150;

export type ProfileFormValues = {
  name: string;
  localityIds: number[];
};

export const PROFILE_FORM_RULES = {
  name: [
    { required: true, whitespace: true, message: 'Informe seu nome.' },
    {
      max: PROFILE_NAME_MAX_LENGTH,
      message: `Use no máximo ${PROFILE_NAME_MAX_LENGTH} caracteres.`,
    },
  ],
  localityIds: [],
} satisfies Record<keyof ProfileFormValues, FormRule[]>;

export const toProfileFormValues = (
  user: User | null,
  localityIds: readonly number[],
): ProfileFormValues => ({
  name: user?.name ?? '',
  localityIds: [...localityIds],
});

const sameIds = (a: readonly number[], b: readonly number[]): boolean =>
  a.length === b.length && a.every((id) => b.includes(id));

/** What the form changed; each field is saved through its own endpoint. */
export type ProfileChanges = Partial<ProfileFormValues>;

/** Only the fields that differ from the saved data; empty when nothing changed. */
export const toProfileChanges = (
  values: ProfileFormValues,
  saved: ProfileFormValues,
): ProfileChanges => {
  const name = values.name.trim();
  const changes: ProfileChanges = {};

  if (name !== saved.name) changes.name = name;
  if (!sameIds(values.localityIds, saved.localityIds)) changes.localityIds = values.localityIds;

  return changes;
};
