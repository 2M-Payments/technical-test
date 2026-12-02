import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '~/hooks/auth/useAuth';
import { ROUTES } from '~/routes';
import type { SignUpInput } from '~/types/auth';
import { getErrorMessage } from '~/utils/errors';

export const MIN_PASSWORD_LENGTH = 8;

/** Creates the account (which also signs the user in) and opens the app. */
export const useSignUpForm = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFinish = async ({ name, email, password }: SignUpInput) => {
    setError(null);
    setIsSubmitting(true);

    try {
      await signUp({ name: name.trim(), email: email.trim(), password });
      navigate(ROUTES.products, { replace: true });
    } catch (signUpError) {
      setError(getErrorMessage(signUpError, 'Não foi possível criar a conta.'));
      setIsSubmitting(false);
    }
  };

  return { error, isSubmitting, handleFinish };
};
