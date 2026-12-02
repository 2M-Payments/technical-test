import { Form } from 'antd';
import { useEffect, useMemo, useState } from 'react';

import {
  toProfileChanges,
  toProfileFormValues,
  type ProfileFormValues,
} from '~/components/account/profileForm';
import { useUserLocalities } from '~/hooks/account/useUserLocalities';
import { useAuth } from '~/hooks/auth/useAuth';
import { useNotify } from '~/hooks/common/useNotify';
import { useLocalities } from '~/hooks/localities/useLocalities';

/**
 * The "personal data" form: name and localities. Loads every locality and the
 * user's links, then saves only what changed: the name through
 * `PATCH /users/me`, the localities through `/users/me/localities`.
 */
export const useProfileForm = () => {
  const { user, updateProfile } = useAuth();
  const localities = useLocalities();
  const userLocalities = useUserLocalities();
  const notify = useNotify();
  const [form] = Form.useForm<ProfileFormValues>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const values = Form.useWatch([], form) as Partial<ProfileFormValues> | undefined;

  useEffect(() => {
    void localities.actions.fetch();
    void userLocalities.actions.fetch();
  }, [localities.actions, userLocalities.actions]);

  const saved = useMemo(
    () => toProfileFormValues(user, userLocalities.ids),
    [user, userLocalities.ids],
  );

  const localityOptions = useMemo(
    () => localities.items.map(({ id, name }) => ({ value: id, label: name })),
    [localities.items],
  );

  const isLoading = [localities.status, userLocalities.status].some(
    (status) => status === 'idle' || status === 'loading',
  );
  const error =
    (localities.status === 'error' && localities.error) ||
    (userLocalities.status === 'error' && userLocalities.error) ||
    null;

  const hasChanges =
    values !== undefined &&
    Object.keys(toProfileChanges({ ...saved, ...values }, saved)).length > 0;

  const retry = () => {
    void localities.actions.fetch();
    void userLocalities.actions.fetch();
  };

  const handleFinish = async (submitted: ProfileFormValues) => {
    const changes = toProfileChanges(submitted, saved);

    if (Object.keys(changes).length === 0) return;

    setIsSubmitting(true);

    try {
      if (changes.name !== undefined) {
        const updated = await updateProfile({ name: changes.name });
        form.setFieldsValue({ name: updated.name });
      }

      if (changes.localityIds !== undefined) {
        await userLocalities.actions.save(changes.localityIds);
      }

      notify.success('Seus dados foram atualizados.');
    } catch (error) {
      notify.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    email: user?.email ?? '',
    initialValues: saved,
    localityOptions,
    hasLocalities: localities.items.length > 0,
    hasChanges,
    isLoading,
    isSubmitting,
    error,
    retry,
    handleFinish,
    handleReset: () => form.setFieldsValue(saved),
  };
};
